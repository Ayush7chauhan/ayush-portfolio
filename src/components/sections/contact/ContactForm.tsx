import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'react-toastify';
import Swal from 'sweetalert2';
import { Send } from 'lucide-react';
import { Button } from '../../common/Button';
import { Input } from '../../common/Input';
import { Textarea } from '../../common/Textarea';

const contactSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  subject: z.string().min(5, { message: "Subject must be at least 5 characters." }),
  message: z.string().min(10, { message: "Message must be at least 10 characters." })
});

type ContactFormValues = z.infer<typeof contactSchema>;

export const ContactForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema)
  });

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    
    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      console.log('Valid Form Submission:', data);
      
      Swal.fire({
        title: 'Message Sent!',
        text: 'I have received your message and will get back to you shortly.',
        icon: 'success',
        confirmButtonColor: '#3b82f6',
        background: '#1e293b',
        color: '#f8fafc',
        customClass: {
          popup: 'rounded-3xl border border-slate-700 shadow-2xl'
        }
      });

      reset();
    } catch {
      toast.error("Oops! Something went wrong. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-card p-8 rounded-3xl border border-border-subtle shadow-xl">
      <h3 className="text-2xl font-bold text-text-main mb-6 tracking-tight">Send a Message</h3>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
          <Input 
            id="name" 
            label="Full Name" 
            placeholder="John Doe" 
            {...register("name")}
            error={errors.name?.message}
            disabled={isSubmitting}
          />
          <Input 
            id="email" 
            label="Email Address" 
            placeholder="john@example.com" 
            {...register("email")}
            error={errors.email?.message}
            disabled={isSubmitting}
          />
        </div>
        
        <Input 
          id="subject" 
          label="Subject" 
          placeholder="How can I help you?" 
          {...register("subject")}
          error={errors.subject?.message}
          disabled={isSubmitting}
        />
        
        <Textarea 
          id="message" 
          label="Message" 
          placeholder="Write your message here..." 
          {...register("message")}
          error={errors.message?.message}
          disabled={isSubmitting}
        />
        
        <Button 
          type="submit" 
          className="w-full mt-6" 
          rightIcon={!isSubmitting ? <Send size={18} /> : undefined}
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Sending...' : 'Send Message'}
        </Button>
      </form>
    </div>
  );
};
