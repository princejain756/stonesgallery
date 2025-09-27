// Simple blog storage utility using localStorage as a lightweight database
// This serves as our "database" for blog interactions

export interface BlogInteraction {
  postId: string;
  likes: number;
  isLiked: boolean;
  comments: Comment[];
}

export interface Comment {
  id: string;
  author: string;
  content: string;
  date: string;
  likes: number;
}

class BlogStorage {
  private readonly STORAGE_PREFIX = 'blog_';

  // Get blog interactions for a specific post
  getBlogInteractions(postId: string): BlogInteraction {
    try {
      const stored = localStorage.getItem(`${this.STORAGE_PREFIX}interactions_${postId}`);
      if (stored) {
        return JSON.parse(stored);
      }

      // Return default interactions if none exist
      return {
        postId,
        likes: Math.floor(Math.random() * 15) + 5, // Random initial likes
        isLiked: false,
        comments: this.getDefaultComments()
      };
    } catch (error) {
      console.error('Error loading blog interactions:', error);
      return {
        postId,
        likes: 5,
        isLiked: false,
        comments: []
      };
    }
  }

  // Save blog interactions for a specific post
  saveBlogInteractions(interactions: BlogInteraction): void {
    try {
      localStorage.setItem(
        `${this.STORAGE_PREFIX}interactions_${interactions.postId}`,
        JSON.stringify(interactions)
      );
    } catch (error) {
      console.error('Error saving blog interactions:', error);
    }
  }

  // Update likes for a post
  updateLikes(postId: string, likes: number, isLiked: boolean): void {
    const interactions = this.getBlogInteractions(postId);
    interactions.likes = likes;
    interactions.isLiked = isLiked;
    this.saveBlogInteractions(interactions);
  }

  // Add a comment to a post
  addComment(postId: string, comment: Comment): void {
    const interactions = this.getBlogInteractions(postId);
    interactions.comments = [comment, ...interactions.comments];
    this.saveBlogInteractions(interactions);
  }

  // Update comments for a post
  updateComments(postId: string, comments: Comment[]): void {
    const interactions = this.getBlogInteractions(postId);
    interactions.comments = comments;
    this.saveBlogInteractions(interactions);
  }

  // Get all stored blog data (for analytics/stats)
  getAllBlogData(): Record<string, BlogInteraction> {
    const data: Record<string, BlogInteraction> = {};
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith(`${this.STORAGE_PREFIX}interactions_`)) {
          const postId = key.replace(`${this.STORAGE_PREFIX}interactions_`, '');
          data[postId] = this.getBlogInteractions(postId);
        }
      }
    } catch (error) {
      console.error('Error loading all blog data:', error);
    }
    return data;
  }

  // Clear all blog data (for testing/reset purposes)
  clearAllBlogData(): void {
    try {
      const keysToRemove: string[] = [];
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith(this.STORAGE_PREFIX)) {
          keysToRemove.push(key);
        }
      }
      keysToRemove.forEach(key => localStorage.removeItem(key));
    } catch (error) {
      console.error('Error clearing blog data:', error);
    }
  }

  // Get default sample comments
  private getDefaultComments(): Comment[] {
    return [
      {
        id: 'sample-1',
        author: 'Marble Enthusiast',
        content: 'This article perfectly captures the essence of marble craftsmanship. The blend of traditional techniques with modern technology is fascinating!',
        date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        likes: Math.floor(Math.random() * 5) + 1
      },
      {
        id: 'sample-2',
        author: 'Interior Designer',
        content: 'As someone who works with natural stones daily, I appreciate the detailed insights about marble selection and care. Very informative!',
        date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        likes: Math.floor(Math.random() * 3) + 1
      }
    ];
  }

  // Get blog statistics
  getBlogStats(): {
    totalLikes: number;
    totalComments: number;
    totalPosts: number;
    mostLikedPost: { id: string; likes: number } | null;
  } {
    const allData = this.getAllBlogData();
    let totalLikes = 0;
    let totalComments = 0;
    let mostLikedPost: { id: string; likes: number } | null = null;

    Object.entries(allData).forEach(([postId, interactions]) => {
      totalLikes += interactions.likes;
      totalComments += interactions.comments.length;

      if (!mostLikedPost || interactions.likes > mostLikedPost.likes) {
        mostLikedPost = { id: postId, likes: interactions.likes };
      }
    });

    return {
      totalLikes,
      totalComments,
      totalPosts: Object.keys(allData).length,
      mostLikedPost
    };
  }
}

// Export singleton instance
export const blogStorage = new BlogStorage();

// Export types for external use
export type { BlogInteraction, Comment };


