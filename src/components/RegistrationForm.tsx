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
import { supabase } from '@/lib/supabase';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email'),
  whatsapp: z.string().min(10, 'Please enter a valid WhatsApp number'),
  whyCampfire: z.string().min(10, 'Tell us a bit more'),
});

type FormData = z.infer<typeof formSchema>;

const RegistrationForm = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();
  
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: FormData) => {
    try {
      // Save to Supabase
      const { error } = await supabase
        .from('registrations')
        .insert([{
          name: data.name,
          email: data.email,
          whatsapp: data.whatsapp,
          why_campfire: data.whyCampfire,
          created_at: new Date().toISOString(),
        }]);

      if (error) throw error;

      // Success confetti
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#22c55e', '#4ade80', '#86efac'],
      });
      
      setIsSubmitted(true);
    } catch (error: any) {
      console.error('Registration error:', error);
      toast({
        title: 'Registration Failed',
        description: error.message || 'Something went wrong. Please try again.',
        variant: 'destructive',
      });
    }
  };

  if (isSubmitted) {
    return (
      <section id="register" className="py-32 px-6 md:px-12 lg:px-20 bg-secondary/50">
        <div className="max-w-xl mx-auto text-center">
          <p className="text-5xl mb-8">🔥</p>
          <p className="text-2xl md:text-3xl font-light mb-6">You're In</p>
          <p className="text-foreground/70 mb-8 prose-camp-sm">
            We'll reach out on WhatsApp with details. See you at Lodhi Garden.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="register" className="py-32 px-6 md:px-12 lg:px-20 bg-secondary/50">
      <div className="max-w-xl mx-auto">
        <p className="label-mono text-foreground/50 mb-8">REGISTER</p>
        
        <p className="text-2xl md:text-3xl font-light mb-16">
          Join us at Lodhi Garden on 22 Feb.
        </p>
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          <div className="space-y-3">
            <Label htmlFor="name" className="label-mono text-xs text-foreground/50">NAME</Label>
            <Input 
              id="name" 
              placeholder="Your name" 
              {...register('name')}
              className="bg-background/50 border-border h-12 text-base rounded-none"
            />
            {errors.name && (
              <p className="text-sm text-destructive">{errors.name.message}</p>
            )}
          </div>
          
          <div className="space-y-3">
            <Label htmlFor="email" className="label-mono text-xs text-foreground/50">EMAIL</Label>
            <Input 
              id="email" 
              type="email" 
              placeholder="you@example.com" 
              {...register('email')}
              className="bg-background/50 border-border h-12 text-base rounded-none"
            />
            {errors.email && (
              <p className="text-sm text-destructive">{errors.email.message}</p>
            )}
          </div>
          
          <div className="space-y-3">
            <Label htmlFor="whatsapp" className="label-mono text-xs text-foreground/50">WHATSAPP</Label>
            <Input 
              id="whatsapp" 
              placeholder="+91 98765 43210" 
              {...register('whatsapp')}
              className="bg-background/50 border-border h-12 text-base rounded-none"
            />
            {errors.whatsapp && (
              <p className="text-sm text-destructive">{errors.whatsapp.message}</p>
            )}
          </div>
          
          <div className="space-y-3">
            <Label htmlFor="whyCampfire" className="label-mono text-xs text-foreground/50">WHAT ARE YOU BUILDING?</Label>
            <Textarea 
              id="whyCampfire" 
              placeholder="Tell us about yourself, what you're working on, or what brings you here..." 
              rows={4}
              {...register('whyCampfire')}
              className="bg-background/50 border-border text-base resize-none rounded-none"
            />
            {errors.whyCampfire && (
              <p className="text-sm text-destructive">{errors.whyCampfire.message}</p>
            )}
          </div>
          
          <div className="pt-4">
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
          </div>
        </form>
      </div>
    </section>
  );
};

export default RegistrationForm;
