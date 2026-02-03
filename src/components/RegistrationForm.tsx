import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { MessageCircle, Send, PartyPopper } from 'lucide-react';
import confetti from 'canvas-confetti';

const formSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email'),
  whatsapp: z.string().min(10, 'Please enter a valid WhatsApp number'),
  whyCampfire: z.string().min(20, 'Tell us a bit more (at least 20 characters)'),
  dietary: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

const RegistrationForm = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: FormData) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log('Form submitted:', data);
    
    // Trigger confetti
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#10B981', '#34D399', '#6EE7B7'],
    });
    
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <section id="register" className="py-24 px-4 bg-secondary/30">
        <div className="container max-w-lg">
          <div className="text-center p-12 rounded-2xl bg-card border border-primary/30">
            <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-6">
              <PartyPopper className="w-10 h-10 text-primary" />
            </div>
            <h2 className="text-3xl font-bold mb-4">You're In! 🔥</h2>
            <p className="text-muted-foreground mb-6">
              Check your WhatsApp for next steps. See you around the fire.
            </p>
            <Button variant="heroOutline" asChild>
              <a 
                href="https://discord.gg/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                Join Discord Community
              </a>
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="register" className="py-24 px-4 bg-secondary/30">
      <div className="container max-w-lg">
        <h2 className="text-3xl md:text-5xl font-bold mb-4 text-center">
          Claim Your Spot
        </h2>
        <p className="text-muted-foreground text-center mb-12">
          50 spots. Once they're gone, they're gone.
        </p>
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 p-8 rounded-2xl bg-card border border-border">
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input 
              id="name" 
              placeholder="Your full name" 
              {...register('name')}
              className="bg-background"
            />
            {errors.name && (
              <p className="text-sm text-destructive">{errors.name.message}</p>
            )}
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input 
              id="email" 
              type="email" 
              placeholder="you@example.com" 
              {...register('email')}
              className="bg-background"
            />
            {errors.email && (
              <p className="text-sm text-destructive">{errors.email.message}</p>
            )}
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="whatsapp">WhatsApp Number</Label>
            <Input 
              id="whatsapp" 
              placeholder="+91 98765 43210" 
              {...register('whatsapp')}
              className="bg-background"
            />
            {errors.whatsapp && (
              <p className="text-sm text-destructive">{errors.whatsapp.message}</p>
            )}
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="whyCampfire">Why Campfire?</Label>
            <Textarea 
              id="whyCampfire" 
              placeholder="What brings you here? What are you building? What do you want to learn?" 
              rows={4}
              {...register('whyCampfire')}
              className="bg-background resize-none"
            />
            {errors.whyCampfire && (
              <p className="text-sm text-destructive">{errors.whyCampfire.message}</p>
            )}
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="dietary">Dietary Preferences (optional)</Label>
            <Input 
              id="dietary" 
              placeholder="Veg, non-veg, allergies..." 
              {...register('dietary')}
              className="bg-background"
            />
          </div>
          
          <Button 
            type="submit" 
            variant="hero" 
            size="xl" 
            className="w-full"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              'Submitting...'
            ) : (
              <>
                <Send className="w-4 h-4" />
                Secure My Spot
              </>
            )}
          </Button>
          
          <div className="text-center pt-4 border-t border-border">
            <p className="text-sm text-muted-foreground mb-3">Join the community</p>
            <Button variant="heroOutline" size="sm" asChild>
              <a 
                href="https://discord.gg/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                Discord
              </a>
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default RegistrationForm;
