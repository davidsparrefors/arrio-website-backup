import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(1, { message: "Name is required" }).max(100, { message: "Name must be less than 100 characters" }),
  email: z.string().trim().email({ message: "Please enter a valid email address" }).max(255, { message: "Email must be less than 255 characters" }),
  message: z.string().trim().min(1, { message: "Message is required" }).max(1000, { message: "Message must be less than 1000 characters" }),
});

interface ContactModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const ContactModal = ({ open, onOpenChange }: ContactModalProps) => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { toast } = useToast();

  const handleChange = (field: keyof typeof formData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const validation = contactSchema.safeParse(formData);
    if (!validation.success) {
      const fieldErrors: Record<string, string> = {};
      validation.error.errors.forEach((err) => {
        if (err.path[0]) {
          fieldErrors[err.path[0] as string] = err.message;
        }
      });
      setErrors(fieldErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      const { error: dbError } = await supabase
        .from("contact_submissions")
        .insert([{
          name: validation.data.name,
          email: validation.data.email,
          message: validation.data.message,
        }]);

      if (dbError) {
        throw dbError;
      }

      toast({
        title: "Message sent! ✉️",
        description: "Thank you for reaching out. We'll get back to you soon!",
      });

      setFormData({ name: "", email: "", message: "" });
      onOpenChange(false);
    } catch (err) {
      if (import.meta.env.DEV) {
        console.error("Contact submission error:", err);
      }
      setErrors({ form: "Something went wrong. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg bg-card border-arrio-sage/20">
        <DialogHeader>
          <DialogTitle className="text-2xl font-light text-architectural text-arrio-base-purple">
            Get in Touch
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Have questions or want to learn more? Send us a message.
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4 mt-4" noValidate>
          <div className="space-y-2">
            <Label htmlFor="name" className="text-minimal text-arrio-purple">Name</Label>
            <Input
              id="name"
              type="text"
              placeholder="Your name"
              value={formData.name}
              onChange={handleChange("name")}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "name-error" : undefined}
              className="bg-input border-arrio-sage/30 focus:ring-arrio-forest focus:border-arrio-forest"
            />
            {errors.name && (
              <p id="name-error" className="text-sm text-destructive" role="alert">{errors.name}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="contact-email" className="text-minimal text-arrio-purple">Email</Label>
            <Input
              id="contact-email"
              type="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange("email")}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
              className="bg-input border-arrio-sage/30 focus:ring-arrio-forest focus:border-arrio-forest"
            />
            {errors.email && (
              <p id="email-error" className="text-sm text-destructive" role="alert">{errors.email}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="message" className="text-minimal text-arrio-purple">Message</Label>
            <Textarea
              id="message"
              placeholder="How can we help you?"
              value={formData.message}
              onChange={handleChange("message")}
              rows={4}
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? "message-error" : undefined}
              className="bg-input border-arrio-sage/30 focus:ring-arrio-forest focus:border-arrio-forest resize-none"
            />
            {errors.message && (
              <p id="message-error" className="text-sm text-destructive" role="alert">{errors.message}</p>
            )}
          </div>

          {errors.form && (
            <p className="text-sm text-destructive" role="alert">{errors.form}</p>
          )}
          
          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-arrio-forest hover:bg-arrio-forest/90 text-white"
          >
            {isSubmitting ? "Sending..." : "Send Message"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default ContactModal;
