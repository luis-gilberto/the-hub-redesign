import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeftIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function ScopeIQPage() {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background pt-24 pb-16">
      <div className="max-w-screen-xl mx-auto px-8">
        <Button
          onClick={() => navigate('/')}
          variant="ghost"
          className="mb-8 text-text-primary hover:text-primary"
        >
          <ArrowLeftIcon size={20} className="mr-2" />
          Back to Hub
        </Button>

        <div className="space-y-12">
          <div>
            <h1 className="text-h1 md:text-6xl font-bold mb-4 text-text-primary">
              Scope IQ
            </h1>
            <p className="text-h2 text-text-secondary mb-8">
              Vision & Insight for Market Leadership
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-h2 font-bold mb-4 text-text-primary">What We Do</h2>
              <p className="text-body text-text-secondary mb-4">
                Scope IQ provides comprehensive market analysis and foresight. Like a telescope 
                revealing distant horizons, we help you see beyond the immediate landscape to 
                identify opportunities and threats before they become obvious.
              </p>
              <p className="text-body text-text-secondary">
                Our research and analysis capabilities give you the clarity needed to make 
                informed decisions and stay ahead of market trends.
              </p>
            </div>

            <div>
              <h2 className="text-h2 font-bold mb-4 text-text-primary">Key Services</h2>
              <ul className="space-y-3 text-body text-text-secondary">
                <li>• Market Research & Analysis</li>
                <li>• Trend Forecasting</li>
                <li>• Competitive Landscape Mapping</li>
                <li>• Consumer Behavior Studies</li>
                <li>• Opportunity Assessment</li>
                <li>• Strategic Foresight Planning</li>
              </ul>
            </div>
          </div>

          <div className="bg-foreground p-12 text-center">
            <h2 className="text-h2 font-bold mb-4 text-primary-foreground">
              Ready to See Further?
            </h2>
            <p className="text-body text-muted-foreground mb-8 max-w-2xl mx-auto">
              Let's discuss how Scope IQ can provide the insights you need for market leadership.
            </p>
            <Button
              onClick={() => navigate('/#contact')}
              className="bg-primary text-primary-foreground hover:bg-primary hover:opacity-90 font-normal px-8 py-6 text-body"
            >
              Get in Touch
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
