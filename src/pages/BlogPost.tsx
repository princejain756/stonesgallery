import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import {
  Calendar,
  Clock,
  User,
  ArrowLeft,
  Share2,
  Bookmark,
  Heart,
  MessageCircle,
  Sparkles,
  Home,
  TreePine,
  Wrench,
  Eye,
  BookOpen,
  ThumbsUp,
  Send,
  Facebook,
  Twitter,
  Instagram,
  Copy,
  Check
} from 'lucide-react';
import { blogPosts } from '@/data/blogPosts';
import { blogStorage } from '@/lib/blogStorage';
import Header from '@/components/Header';
import AISummarizer from '@/components/AISummarizer';
import SEO from '@/components/SEO';
import { SITE } from '@/lib/seo';

// Function to render blog content with proper formatting
const renderBlogContent = (content: string) => {
  const lines = content.split('\n');
  const elements: JSX.Element[] = [];
  let key = 0;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();

    // Skip empty lines
    if (!line) continue;

    // Handle blockquotes
    if (line.startsWith('> ')) {
      const quoteContent = line.substring(2);
      elements.push(
        <blockquote key={key++} className="border-l-4 border-accent pl-6 py-4 my-8 bg-muted/30 rounded-r-lg italic text-foreground">
          <p className="text-lg leading-relaxed">{quoteContent}</p>
        </blockquote>
      );
    }
    // Handle headings
    else if (line.startsWith('# ')) {
      elements.push(
        <h1 key={key++} className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-6 mt-8 first:mt-0 leading-tight">
          {line.substring(2)}
        </h1>
      );
    } else if (line.startsWith('## ')) {
      elements.push(
        <h2 key={key++} className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-4 mt-8 leading-tight border-b-2 border-accent/20 pb-2">
          {line.substring(3)}
        </h2>
      );
    } else if (line.startsWith('### ')) {
      elements.push(
        <h3 key={key++} className="text-xl md:text-2xl font-serif font-semibold text-foreground mb-3 mt-6 leading-tight">
          {line.substring(4)}
        </h3>
      );
    }
    // Handle bold text (**text**)
    else if (line.includes('**')) {
      const parts = line.split('**');
      const processedParts = parts.map((part, index) => {
        if (index % 2 === 1) {
          return <strong key={index} className="font-semibold text-accent">{part}</strong>;
        }
        return part;
      });

      elements.push(
        <p key={key++} className="text-foreground leading-relaxed mb-4 text-lg">
          {processedParts}
        </p>
      );
    }
    // Handle lists (starting with - or *)
    else if (line.startsWith('- ') || line.startsWith('* ')) {
      const listItems: JSX.Element[] = [];
      let j = i;

      // Collect all consecutive list items
      while (j < lines.length && (lines[j].trim().startsWith('- ') || lines[j].trim().startsWith('* '))) {
        const listItem = lines[j].trim();
        const content = listItem.startsWith('- ') ? listItem.substring(2) : listItem.substring(2);
        listItems.push(
          <li key={listItems.length} className="mb-2 text-lg leading-relaxed">
            {content}
          </li>
        );
        j++;
      }

      elements.push(
        <ul key={key++} className="list-disc list-inside mb-6 space-y-2 text-foreground">
          {listItems}
        </ul>
      );

      i = j - 1; // Skip the processed lines
    }
    // Handle numbered lists
    else if (/^\d+\./.test(line)) {
      const listItems: JSX.Element[] = [];
      let j = i;

      // Collect all consecutive numbered items
      while (j < lines.length && /^\d+\./.test(lines[j].trim())) {
        const listItem = lines[j].trim();
        const content = listItem.replace(/^\d+\.\s*/, '');
        listItems.push(
          <li key={listItems.length} className="mb-2 text-lg leading-relaxed">
            {content}
          </li>
        );
        j++;
      }

      elements.push(
        <ol key={key++} className="list-decimal list-inside mb-6 space-y-2 text-foreground">
          {listItems}
        </ol>
      );

      i = j - 1; // Skip the processed lines
    }
    // Handle regular paragraphs
    else {
      elements.push(
        <p key={key++} className="text-foreground leading-relaxed mb-4 text-lg">
          {line}
        </p>
      );
    }
  }

  return elements;
};

const BlogPost: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find(p => p.slug === slug);
  const [readingProgress, setReadingProgress] = React.useState(0);
  const [likes, setLikes] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [comments, setComments] = useState<import('@/lib/blogStorage').Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [commentAuthor, setCommentAuthor] = useState('');
  const [showShareOptions, setShowShareOptions] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Load data from blogStorage on component mount
  useEffect(() => {
    if (post) {
      const interactions = blogStorage.getBlogInteractions(post.id);
      setLikes(interactions.likes);
      setIsLiked(interactions.isLiked);
      setComments(interactions.comments);
    }
  }, [post]);

  // Save data to blogStorage whenever state changes
  useEffect(() => {
    if (post) {
      blogStorage.updateLikes(post.id, likes, isLiked);
    }
  }, [likes, isLiked, post]);

  useEffect(() => {
    if (post) {
      blogStorage.updateComments(post.id, comments);
    }
  }, [comments, post]);

  // Reading progress tracking
  useEffect(() => {
    const updateReadingProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = (scrollTop / docHeight) * 100;
      setReadingProgress(Math.min(100, Math.max(0, scrollPercent)));
    };

    window.addEventListener('scroll', updateReadingProgress);
    return () => window.removeEventListener('scroll', updateReadingProgress);
  }, []);

  // Handle like functionality
  const handleLike = () => {
    if (isLiked) {
      setLikes(prev => prev - 1);
      setIsLiked(false);
    } else {
      setLikes(prev => prev + 1);
      setIsLiked(true);
    }
  };

  // Handle adding new comment
  const handleAddComment = () => {
    if (!newComment.trim() || !commentAuthor.trim() || !post) return;

    const comment: import('@/lib/blogStorage').Comment = {
      id: Date.now().toString(),
      author: commentAuthor.trim(),
      content: newComment.trim(),
      date: new Date().toISOString(),
      likes: 0
    };

    blogStorage.addComment(post.id, comment);
    setComments(prev => [comment, ...prev]);
    setNewComment('');
    setCommentAuthor('');
  };

  // Handle sharing functionality
  const handleShare = (platform: string) => {
    const url = window.location.href;
    const title = post?.title || 'Check out this blog post';

    switch (platform) {
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
        break;
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`, '_blank');
        break;
      case 'copy':
        navigator.clipboard.writeText(url).then(() => {
          setCopiedLink(true);
          setTimeout(() => setCopiedLink(false), 2000);
        });
        break;
    }
  };

  if (!post) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="max-w-4xl mx-auto px-6 py-24 text-center">
          <BookOpen className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-foreground mb-2">Article Not Found</h1>
          <p className="text-muted-foreground mb-6">
            The article you're looking for doesn't exist.
          </p>
          <Link to="/blog">
            <Button>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Blog
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Art & Craftsmanship':
        return <Sparkles className="w-4 h-4" />;
      case 'Home Design':
        return <Home className="w-4 h-4" />;
      case 'Spiritual & Cultural':
        return <BookOpen className="w-4 h-4" />;
      case 'Sustainability':
        return <TreePine className="w-4 h-4" />;
      case 'Maintenance & Care':
        return <Wrench className="w-4 h-4" />;
      case 'Behind the Scenes':
        return <Eye className="w-4 h-4" />;
      default:
        return <BookOpen className="w-4 h-4" />;
    }
  };

  // Get related posts (same category, excluding current post)
  const relatedPosts = blogPosts
    .filter(p => p.category === post.category && p.id !== post.id)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title={post.title}
        description={post.excerpt}
        canonicalPath={`/blog/${post.slug}`}
        image={post.image.startsWith('http') ? post.image : `${SITE.url}${post.image}`}
        type="article"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: post.title,
          description: post.excerpt,
          image: post.image.startsWith('http') ? post.image : `${SITE.url}${post.image}`,
          author: { '@type': 'Person', name: post.author },
          datePublished: post.date,
          dateModified: post.date,
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': `${SITE.url}/blog/${post.slug}`,
          },
          publisher: {
            '@type': 'Organization',
            name: SITE.name,
            logo: { '@type': 'ImageObject', url: `${SITE.url}/favicon.svg` },
          },
        }}
      />
      <Header />

      {/* Reading Progress Bar */}
      <div className="fixed top-0 left-0 right-0 z-40 h-1 bg-muted">
        <div
          className="h-full bg-accent transition-all duration-150 ease-out"
          style={{ width: `${readingProgress}%` }}
        />
      </div>

      {/* Article Header */}
      <article className="max-w-4xl mx-auto px-6">
        {/* Back Navigation */}
        <div className="pt-24 pb-8">
          <Link to="/blog">
            <Button variant="ghost" className="mb-6">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Blog
            </Button>
          </Link>
        </div>

        {/* Article Meta */}
        <div className="mb-8">
          <div className="flex items-center space-x-4 mb-4">
            <Badge variant="outline" className="flex items-center space-x-1">
              {getCategoryIcon(post.category)}
              <span>{post.category}</span>
            </Badge>
            <div className="flex items-center space-x-1 text-sm text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span>{post.readTime}</span>
            </div>
          </div>

          <h1 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-6 leading-tight">
            {post.title}
          </h1>

          <p className="text-xl text-muted-foreground mb-6 leading-relaxed">
            {post.excerpt}
          </p>

          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-accent-foreground" />
                </div>
                <div>
                  <p className="font-medium text-foreground">{post.author}</p>
                  <p className="text-sm text-muted-foreground">
                    {new Date(post.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Share2 className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="sm">
                <Bookmark className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Featured Image */}
        <div className="mb-12">
          <div className="aspect-video rounded-lg overflow-hidden shadow-elegant">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Article Content */}
        <div className="max-w-none mb-12">
          <div className="prose prose-lg prose-stone max-w-none blog-content">
            {renderBlogContent(post.content)}
          </div>
        </div>

        {/* AI Summarizer */}
        <AISummarizer
          postId={post.id}
          postTitle={post.title}
          postContent={post.content}
        />

        {/* Article Tags */}
        <div className="mb-12">
          <h3 className="text-lg font-semibold text-foreground mb-4">Tags</h3>
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="text-sm">
                {tag}
              </Badge>
            ))}
          </div>
        </div>

        <Separator className="my-12" />

        {/* Article Actions */}
        <div className="flex items-center justify-between mb-12">
          <div className="flex items-center space-x-4">
            <Button
              variant={isLiked ? "default" : "outline"}
              className={`flex items-center space-x-2 ${isLiked ? 'bg-accent hover:bg-accent/90' : ''}`}
              onClick={handleLike}
            >
              <ThumbsUp className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
              <span>{likes} Like{likes !== 1 ? 's' : ''}</span>
            </Button>
            <Button variant="outline" className="flex items-center space-x-2" onClick={() => {
              document.getElementById('comment-section')?.scrollIntoView({ behavior: 'smooth' });
            }}>
              <MessageCircle className="w-4 h-4" />
              <span>{comments.length} Comment{comments.length !== 1 ? 's' : ''}</span>
            </Button>
          </div>

          <div className="relative">
            <Button
              variant="outline"
              className="flex items-center space-x-2"
              onClick={() => setShowShareOptions(!showShareOptions)}
            >
              <Share2 className="w-4 h-4" />
              <span>Share</span>
            </Button>

            {showShareOptions && (
              <div className="absolute right-0 top-full mt-2 bg-background border border-border rounded-lg shadow-lg p-3 z-10 min-w-[200px]">
                <div className="flex flex-col space-y-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="justify-start"
                    onClick={() => handleShare('facebook')}
                  >
                    <Facebook className="w-4 h-4 mr-2" />
                    Share on Facebook
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="justify-start"
                    onClick={() => handleShare('twitter')}
                  >
                    <Twitter className="w-4 h-4 mr-2" />
                    Share on Twitter
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="justify-start"
                    onClick={() => handleShare('copy')}
                  >
                    {copiedLink ? (
                      <Check className="w-4 h-4 mr-2 text-green-500" />
                    ) : (
                      <Copy className="w-4 h-4 mr-2" />
                    )}
                    {copiedLink ? 'Copied!' : 'Copy Link'}
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Comments Section */}
        <div id="comment-section" className="mt-16">
          <Separator className="mb-8" />
          <h3 className="text-2xl font-serif font-bold text-foreground mb-6">
            Comments ({comments.length})
          </h3>

          {/* Add Comment Form */}
          <Card className="mb-8">
            <CardContent className="p-6">
              <h4 className="text-lg font-semibold mb-4">Leave a Comment</h4>
              <div className="space-y-4">
                <div>
                  <input
                    type="text"
                    placeholder="Your name"
                    value={commentAuthor}
                    onChange={(e) => setCommentAuthor(e.target.value)}
                    className="w-full px-4 py-2 border border-border rounded-md bg-background focus:border-accent focus:outline-none"
                  />
                </div>
                <Textarea
                  placeholder="Share your thoughts about this article..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  className="min-h-[100px]"
                />
                <div className="flex justify-end">
                  <Button
                    onClick={handleAddComment}
                    disabled={!newComment.trim() || !commentAuthor.trim()}
                    className="bg-accent hover:bg-accent/90"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Post Comment
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Comments List */}
          {comments.length > 0 ? (
            <div className="space-y-6">
              {comments.map((comment) => (
                <Card key={comment.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
                        <User className="w-5 h-5 text-accent" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <h5 className="font-semibold text-foreground">{comment.author}</h5>
                            <p className="text-sm text-muted-foreground">
                              {new Date(comment.date).toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                              })}
                            </p>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-muted-foreground hover:text-accent"
                          >
                            <ThumbsUp className="w-4 h-4 mr-1" />
                            {comment.likes}
                          </Button>
                        </div>
                        <p className="text-foreground leading-relaxed">{comment.content}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <MessageCircle className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h4 className="text-lg font-semibold text-foreground mb-2">No comments yet</h4>
              <p className="text-muted-foreground">Be the first to share your thoughts about this article!</p>
            </div>
          )}
        </div>
      </article>

      {/* Related Articles */}
      {relatedPosts.length > 0 && (
        <section className="bg-muted/30 py-16">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-2xl font-serif font-bold text-foreground mb-8">
              Related Articles
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map((relatedPost) => (
                <Card key={relatedPost.id} className="overflow-hidden shadow-card hover:shadow-elegant transition-all duration-300 group">
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={relatedPost.image}
                      alt={relatedPost.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  <CardContent className="p-6">
                    <Badge variant="outline" className="mb-3 flex items-center space-x-1 w-fit">
                      {getCategoryIcon(relatedPost.category)}
                      <span>{relatedPost.category}</span>
                    </Badge>

                    <h3 className="font-serif font-bold text-foreground mb-3 line-clamp-2 group-hover:text-accent transition-colors">
                      <Link to={`/blog/${relatedPost.slug}`} className="hover:underline">
                        {relatedPost.title}
                      </Link>
                    </h3>

                    <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                      {relatedPost.excerpt}
                    </p>

                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{relatedPost.author}</span>
                      <span>{relatedPost.readTime}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Newsletter CTA */}
      <section className="py-16 bg-primary/5">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-serif font-bold text-foreground mb-4">
            Enjoyed this article?
          </h2>
          <p className="text-muted-foreground mb-8">
            Subscribe to our newsletter for more insights on marble craftsmanship,
            design trends, and exclusive offers from Dish Impex LLP.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto mb-6">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-2 border border-border rounded-md bg-background"
            />
            <Button className="bg-accent hover:bg-accent/90">
              Subscribe
            </Button>
          </div>

          <div className="flex items-center justify-center space-x-4 text-sm text-muted-foreground">
            <span>📧 Weekly newsletter</span>
            <span>🎨 Exclusive design tips</span>
            <span>🏛️ Project showcases</span>
          </div>
        </div>
      </section>

      {/* Back to Top */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          variant="outline"
          size="sm"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="rounded-full shadow-lg"
        >
          ↑
        </Button>
      </div>
    </div>
  );
};

export default BlogPost;
