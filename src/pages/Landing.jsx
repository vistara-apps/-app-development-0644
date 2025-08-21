import React from 'react';
import { Link } from 'react-router-dom';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Brain, Search, MessageSquare, Users, ArrowRight, CheckCircle } from 'lucide-react';

const Landing = () => {
  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Skill Matching',
      description: 'Advanced embeddings technology identifies precise matches for highly specific technical skills.'
    },
    {
      icon: Users,
      title: 'Bias-Free Recruiting',
      description: 'Focus on skills and experience while filtering out superficial factors for fair candidate selection.'
    },
    {
      icon: MessageSquare,
      title: 'Automated Outreach',
      description: 'Generate personalized messages that increase response rates and save time.'
    },
    {
      icon: Search,
      title: 'Niche Talent Discovery',
      description: 'Find candidates with emerging technologies and highly specialized skill sets.'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Head of Engineering at TechCorp',
      content: 'SkillMatch AI helped us find a Rust blockchain developer in 2 days. Previously took us 3 months.'
    },
    {
      name: 'Mike Chen',
      role: 'Talent Acquisition Lead',
      content: 'The bias-reduced matching is a game changer. We\'re finding diverse talent we never would have discovered.'
    }
  ];

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface shadow-sm">
        <div className="container py-md">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Brain className="h-8 w-8 text-accent" />
              <span className="text-xl font-bold text-primary">SkillMatch AI</span>
            </div>
            
            <div className="flex items-center gap-4">
              <ConnectButton />
              <Link to="/login" className="text-text-secondary hover:text-primary">
                Sign In
              </Link>
              <Link to="/signup" className="btn btn-primary">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-24">
        <div className="container text-center">
          <h1 className="text-5xl font-bold text-primary mb-lg">
            Find Niche Tech Talent
            <br />
            <span className="text-accent">Instantly with AI</span>
          </h1>
          
          <p className="text-xl text-text-secondary mb-xl max-w-2xl mx-auto">
            Stop spending weeks searching for specialized developers. Our AI-powered platform 
            identifies perfect skill matches and automates personalized outreach.
          </p>
          
          <div className="flex items-center justify-center gap-4">
            <Link to="/signup" className="btn btn-primary text-lg px-xl py-md">
              Start Free Trial
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link to="/pricing" className="btn btn-secondary text-lg px-xl py-md">
              View Pricing
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-surface">
        <div className="container">
          <div className="text-center mb-xl">
            <h2 className="text-3xl font-bold text-primary mb-md">
              Powered by Advanced AI Technology
            </h2>
            <p className="text-xl text-text-secondary">
              Transform your recruiting process with intelligent automation
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-lg">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="card text-center">
                  <div className="bg-accent/10 w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-md">
                    <Icon className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="font-semibold text-primary mb-2">{feature.title}</h3>
                  <p className="text-text-secondary">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24">
        <div className="container">
          <div className="text-center mb-xl">
            <h2 className="text-3xl font-bold text-primary mb-md">
              How SkillMatch AI Works
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-lg">
            <div className="text-center">
              <div className="bg-accent text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-md text-xl font-bold">
                1
              </div>
              <h3 className="font-semibold text-primary mb-2">Describe Your Needs</h3>
              <p className="text-text-secondary">Input specific technical skills and requirements for your role</p>
            </div>
            
            <div className="text-center">
              <div className="bg-accent text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-md text-xl font-bold">
                2
              </div>
              <h3 className="font-semibold text-primary mb-2">AI Finds Matches</h3>
              <p className="text-text-secondary">Our algorithm analyzes millions of profiles to find perfect skill matches</p>
            </div>
            
            <div className="text-center">
              <div className="bg-accent text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-md text-xl font-bold">
                3
              </div>
              <h3 className="font-semibold text-primary mb-2">Automated Outreach</h3>
              <p className="text-text-secondary">Send personalized messages generated by AI to increase response rates</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-surface">
        <div className="container">
          <div className="text-center mb-xl">
            <h2 className="text-3xl font-bold text-primary mb-md">
              Trusted by Leading Companies
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-lg max-w-4xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="card">
                <p className="text-text-secondary mb-md italic">"{testimonial.content}"</p>
                <div>
                  <div className="font-semibold text-primary">{testimonial.name}</div>
                  <div className="text-text-secondary text-sm">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="container text-center">
          <h2 className="text-3xl font-bold text-primary mb-md">
            Ready to Find Your Next Top Developer?
          </h2>
          <p className="text-xl text-text-secondary mb-xl">
            Join hundreds of recruiters who've transformed their hiring process
          </p>
          
          <Link to="/signup" className="btn btn-primary text-lg px-xl py-md">
            Start Free Trial
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-white py-lg">
        <div className="container">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Brain className="h-6 w-6" />
              <span className="font-bold">SkillMatch AI</span>
            </div>
            
            <div className="flex items-center gap-lg">
              <Link to="/pricing" className="hover:text-accent transition-colors">
                Pricing
              </Link>
              <Link to="/login" className="hover:text-accent transition-colors">
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;