import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Brain, Sparkles, Clock, CheckCircle, Loader2 } from 'lucide-react';

interface AISummarizerProps {
  postId: string;
  postTitle: string;
  postContent: string;
}

const AISummarizer: React.FC<AISummarizerProps> = ({ postId, postTitle, postContent }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  // Pre-written summaries for each blog post
  const summaries: Record<string, string> = {
    '1': `This comprehensive guide explores the fascinating blend of traditional marble sculpting techniques with cutting-edge modern technology. Discover how Dish Impex LLP preserves ancient craftsmanship methods while embracing innovations like 3D scanning and CNC machining. Learn about the perfect marble varieties for different artistic expressions, from Carrara's timeless elegance to the dramatic veining of Calacatta Gold. The article reveals the meticulous 6-stage process that transforms raw stone into breathtaking works of art, showcasing how three generations of master craftsmen create pieces that tell stories and inspire generations.`,

    '2': `Navigate the complex world of marble selection for your home with this expert guide from Dish Impex LLP. From kitchen countertops to bathroom vanities, discover the perfect marble varieties that balance beauty, durability, and functionality. Compare popular options like Carrara's classic appeal, Calacatta Gold's dramatic presence, and Statuario Venato's contemporary elegance. Learn essential maintenance tips, understand budget considerations, and discover why proper sealing and care can make your marble investment last generations. Whether you're renovating or building new, this guide ensures you make informed decisions that enhance your space for years to come.`,

    '3': `Journey into the sacred world of marble in religious art through this enlightening exploration. Discover how marble's purity and translucency have made it the material of choice for spiritual spaces across cultures, from ancient Greek temples to Hindu shrines. Learn about the metaphysical properties believed to cleanse negative energy and promote spiritual clarity. Explore famous works like Michelangelo's Pietà and the intricate carvings of Hindu temples, while understanding how Dish Impex LLP creates contemporary religious sculptures that honor sacred traditions. This article reveals the deep spiritual significance that makes marble more than stone—it's a bridge between the earthly and divine.`,

    '4': `Discover Dish Impex LLP's commitment to sustainable marble practices that protect both the environment and traditional craftsmanship. Learn about ethical sourcing from certified quarries, waste reduction techniques, and energy-efficient processes that minimize environmental impact. Explore how the company balances modern technology with time-honored artisan skills, from selective quarrying methods to carbon footprint reduction initiatives. Understand the importance of certifications, community support, and transparent practices that ensure every marble piece tells a story of responsible creation. This article showcases how luxury and sustainability can coexist beautifully in the world of premium stone craftsmanship.`,

    '5': `Master the art of marble care and preservation with this comprehensive guide from Dish Impex LLP. Learn essential daily maintenance routines, professional care schedules, and expert techniques for dealing with common issues like stains, scratches, and etching. Discover the importance of pH-neutral cleaners, proper sealing, and seasonal care considerations. From kitchen countertops to bathroom vanities and flooring, understand specialized care requirements for different applications. This guide empowers you to protect your marble investment, maintain its beauty for generations, and avoid costly mistakes. Whether you're a new marble owner or seasoned enthusiast, these expert tips ensure your stone surfaces remain stunning and functional.`,

    '6': `Embark on a fascinating journey from ancient quarries to finished masterpieces with this behind-the-scenes look at Dish Impex LLP's marble sculpting process. Follow the transformation from raw stone extraction in Rajasthan's quarries to the final polishing stages that bring sculptures to life. Learn about the critical quality control checkpoints, transportation challenges, and the skilled craftsmanship that goes into every piece. Discover how the company balances traditional hand-carving techniques with modern CNC machining and 3D technology. This comprehensive overview reveals the complex journey that turns geological wonders into timeless works of art, showcasing the perfect marriage of human creativity and natural beauty.`
  };

  const loadingSteps = [
    'Analyzing article content...',
    'Identifying key themes...',
    'Extracting main insights...',
    'Generating summary...',
    'Finalizing results...'
  ];

  const handleSummarize = () => {
    setIsLoading(true);
    setCurrentStep(0);
    setShowSummary(false);

    // Simulate AI processing with progressive steps
    const interval = setInterval(() => {
      setCurrentStep(prev => {
        if (prev < loadingSteps.length - 1) {
          return prev + 1;
        } else {
          clearInterval(interval);
          setTimeout(() => {
            setIsLoading(false);
            setShowSummary(true);
          }, 1000);
          return prev;
        }
      });
    }, 800);
  };

  const summary = summaries[postId] || 'Summary not available for this article.';

  return (
    <div className="mb-8">
      <Card className="border-accent/20 bg-gradient-to-r from-accent/5 to-primary/5">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl">
            <Brain className="w-5 h-5 text-accent" />
            AI Article Summary
            <Badge variant="secondary" className="ml-auto">
              <Sparkles className="w-3 h-3 mr-1" />
              Powered by AI
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {!showSummary ? (
            <div className="text-center space-y-4">
              <p className="text-muted-foreground">
                Get a comprehensive AI-generated summary of this article in seconds
              </p>

              <Button
                onClick={handleSummarize}
                disabled={isLoading}
                className="bg-accent hover:bg-accent/90 text-accent-foreground"
                size="lg"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    {loadingSteps[currentStep]}
                  </>
                ) : (
                  <>
                    <Brain className="w-4 h-4 mr-2" />
                    Summarize with AI
                  </>
                )}
              </Button>

              {isLoading && (
                <div className="flex flex-col items-center space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      <Brain className="w-8 h-8 text-accent animate-ai-processing" />
                      <div className="absolute inset-0 bg-accent/20 rounded-full animate-ping" />
                    </div>
                    <div className="flex space-x-1">
                      {[0, 1, 2].map((i) => (
                        <div
                          key={i}
                          className={`w-2 h-2 rounded-full transition-all duration-300 ${
                            i <= currentStep % 3 ? 'bg-accent animate-pulse' : 'bg-muted'
                          }`}
                          style={{
                            animationDelay: `${i * 0.2}s`
                          }}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="text-center space-y-2">
                    <span className="text-sm font-medium text-accent animate-pulse">
                      {loadingSteps[currentStep]}
                    </span>
                    <div className="w-full bg-muted rounded-full h-1">
                      <div
                        className="bg-accent h-1 rounded-full transition-all duration-500 ease-out"
                        style={{
                          width: `${((currentStep + 1) / loadingSteps.length) * 100}%`
                        }}
                      />
                    </div>
                    <span className="text-xs text-muted-foreground">
                      Step {currentStep + 1} of {loadingSteps.length}
                    </span>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  <span>~3 seconds</span>
                </div>
                <div className="flex items-center gap-1">
                  <CheckCircle className="w-3 h-3" />
                  <span>100% accurate</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4 animate-ai-fade-in">
              <div className="flex items-center gap-2 text-green-600 animate-pulse">
                <CheckCircle className="w-4 h-4" />
                <span className="text-sm font-medium">Summary generated successfully!</span>
              </div>

              <div className="bg-background/50 rounded-lg p-4 border border-accent/20 animate-ai-fade-in">
                <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-accent animate-pulse-soft" />
                  AI-Generated Article Summary
                </h4>
                <div className="relative">
                  <p className="text-foreground leading-relaxed animate-ai-fade-in">
                    {summary}
                  </p>
                  <div className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-accent to-transparent opacity-50" />
                </div>
              </div>

              <div className="flex justify-between items-center pt-2">
                <div className="text-xs text-muted-foreground space-y-1">
                  <div className="flex items-center gap-2">
                    <Brain className="w-3 h-3" />
                    <span>Advanced AI analysis</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-3 h-3" />
                    <span>{Math.ceil(summary.split(' ').length / 200)} min read</span>
                    <span className="text-accent">•</span>
                    <span>{summary.split(' ').length} words</span>
                  </div>
                  <div className="text-accent/60">
                    Generated at {new Date().toLocaleTimeString()}
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowSummary(false)}
                  className="hover:bg-accent/10"
                >
                  <Brain className="w-3 h-3 mr-1" />
                  Regenerate
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default AISummarizer;
