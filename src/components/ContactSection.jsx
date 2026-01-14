import { MailIcon, MapPin, PhoneCallIcon, Send } from "lucide-react";
import { FaLinkedin, FaTwitter, FaInstagram, FaFacebook } from "react-icons/fa";
import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

const ContactSection = () => {
  const { toast } = useToast();
  const [IsSubmitting, setIsSubmitting] = useState(false);
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      toast({
        title: "Message sent !",
        description: "Thank you for your message, I'll get back to you soon",
      });
      e.target.reset();
      setIsSubmitting(false);
    }, 1500);
    
  };
  return (
    <section id="Contact" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl mb:text-4xl font-bold mb-4 text-center">
          Get In
          <span className="text-primary"> Touch</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Have a project in the Mind and went to Collabrate? feel free to reach
          out, I'am always open to discuss new oppurtunities.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* conatct information */}
          <div className="space-y-8">
            <h3 className="text-2xl font-semibold mb-6">
              {" "}
              Contact Information
            </h3>
            <div className="space-y-6 justify-center">
              <div className="flex items-start space-x-4">
                <div className="p-3 rounded-full bg-primary/20">
                  <MailIcon className="h-6 w-6 text-primary" />{" "}
                </div>
                <div>
                  <h4>Mail</h4>
                  <a
                    href="mailto:roy3936f@gmail.com"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    roy3936f@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-3 rounded-full bg-primary/20">
                  <PhoneCallIcon className="h-6 w-6 text-primary" />{" "}
                </div>
                <div>
                  <h4>Phone</h4>
                  <a
                    href="tel:8299309293"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    +91 8299309293
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-3 rounded-full bg-primary/20">
                  <MapPin className="h-6 w-6 text-primary" />{" "}
                </div>
                <div>
                  <h4>Location</h4>
                  <a className="text-muted-foreground hover:text-primary transition-colors">
                    Sector 38 west,Chandigarh, India
                  </a>
                </div>
              </div>
            </div>
            <div className="pt-8">
              <h4 className="font-medium mb-4">Connect With Me</h4>
              <div className="flex space-x-4 justify-center ">
                <a href="#" target="_blank">
                  <FaLinkedin size={20} />
                </a>
                <a href="#" target="_blank">
                  <FaTwitter size={20} />
                </a>
                <a href="#" target="_blank">
                  <FaInstagram size={20} />
                </a>
                <a href="#" target="_blank">
                  <FaFacebook size={20} />
                </a>
              </div>
            </div>
          </div>
          <div className="bg-card p-8 rounded-lg shadow-xs">
            <h3 className="text-2xl font-semibold mb-6">Send a Message</h3>
            <form onSubmit={handleSubmit}>
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium mb-2"
                >
                  {" "}
                  your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden
                  focus:ring-2 focus:ring-primary"
                  placeholder="Enter your Name here"
                />

                <label
                  htmlFor="email"
                  className="block text-sm font-medium mb-2"
                >
                  {" "}
                  your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden
                  focus:ring-2 focus:ring-primary"
                  placeholder="Enter the Email"
                />

                <label
                  htmlFor="Message"
                  className="block text-sm font-medium mb-2"
                >
                  {" "}
                  Write your Message
                </label>
                <textarea
                  rows={3}
                  type="text"
                  id="message"
                  name="message"
                  required
                  className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden
                  focus:ring-2 focus:ring-primary resize-none"
                  placeholder="Enter the Message here"
                />
              </div>
              <button
                type="submit"
                value="submit "
                disabled={IsSubmitting}
                className={cn(
                  " cursor-pointer cosmic-button mt-3 w-full flex items-center justify-center"
                )}
              >
                 {IsSubmitting?"message in sending...":"Send Message"} <Send size={16} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
