import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { ArrowRight } from 'lucide-react';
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
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log('Form submitted:', data);
    
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#f97316', '#fb923c', '#fdba74'],
    });
    
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <section id="register" className="py-32 px-6 md:px-12 bg-secondary/30">
        <div className="max-w-xl mx-auto text-center">
          <p className="text-6xl mb-8">🔥</p>
          <h2 className="text-3xl md:text-4xl font-light mb-6">You're In</h2>
          <p className="text-foreground/70 mb-8">
            Check your WhatsApp for next steps. See you around the fire.
          </p>
          <a 
            href="https://discord.gg/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="link-arrow inline-flex"
          >
            Join the Discord community <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>
    );
  }

  return (
    <section id="register" className="py-32 px-6 md:px-12 bg-secondary/30">
      <div className="max-w-xl mx-auto">
        <div className="section-divider mb-12" />
        
        <h2 className="label-mono text-foreground/60 mb-8">
          CLAIM YOUR SPOT
        </h2>
        
        <p className="text-2xl md:text-3xl leading-relaxed font-light mb-12">
          50 spots. Once they're gone, they're gone.
        </p>
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          <div className="space-y-2">
            <Label htmlFor="name" className="label-mono text-xs">NAME</Label>
            <Input 
              id="name" 
              placeholder="Your full name" 
              {...register('name')}
              className="bg-background border-border/50 h-12 text-base"
            />
            {errors.name && (
              <p className="text-sm text-accent">{errors.name.message}</p>
            )}
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="email" className="label-mono text-xs">EMAIL</Label>
            <Input 
              id="email" 
              type="email" 
              placeholder="you@example.com" 
              {...register('email')}
              className="bg-background border-border/50 h-12 text-base"
            />
            {errors.email && (
              <p className="text-sm text-accent">{errors.email.message}</p>
            )}
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="whatsapp" className="label-mono text-xs">WHATSAPP</Label>
            <Input 
              id="whatsapp" 
              placeholder="+91 98765 43210" 
              {...register('whatsapp')}
              className="bg-background border-border/50 h-12 text-base"
            />
            {errors.whatsapp && (
              <p className="text-sm text-accent">{errors.whatsapp.message}</p>
            )}
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="whyCampfire" className="label-mono text-xs">WHY CAMPFIRE?</Label>
            <Textarea 
              id="whyCampfire" 
              placeholder="What brings you here? What are you building?" 
              rows={4}
              {...register('whyCampfire')}
              className="bg-background border-border/50 text-base resize-none"
            />
            {errors.whyCampfire && (
              <p className="text-sm text-accent">{errors.whyCampfire.message}</p>
            )}
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="dietary" className="label-mono text-xs">DIETARY PREFERENCES (OPTIONAL)</Label>
            <Input 
              id="dietary" 
              placeholder="Veg, non-veg, allergies..." 
              {...register('dietary')}
              className="bg-background border-border/50 h-12 text-base"
            />
          </div>
          
          <Button 
            type="submit" 
            variant="hero" 
            size="xl" 
            className="w-full group"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Submitting...' : 'Secure My Spot'}
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </Button>
        </form>
        
        <div className="mt-12 pt-8 border-t border-border text-center">
          <p className="text-sm text-foreground/50 mb-4">Join the community</p>
          <a 
            href="https://discord.gg/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="link-arrow text-sm inline-flex"
          >
            Discord <ArrowRight className="w-3 h-3" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default RegistrationForm;
