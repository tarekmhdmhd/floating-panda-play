"use client";

import { Card, Button, Input, Textarea } from "shadcn/ui";
import { useToast } from "@/hooks/use-toast";

const Index = () => {
  const { showSuccess, showError } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission (replace with actual API call if needed)
    showSuccess("Thank you for signing up!");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="max-w-md w-full mx-auto text-center">
        <h1 className="text-4xl font-bold mb-6">Welcome to Our Product</h1>
        <p className="text-xl text-gray-600 mb-8">
          A simple, elegant landing page built with Dyad.
        </p>
        <form onSubmit={handleSubmit} className="max-w-md mx-auto">
          <Card className="p-6 bg-white rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4">Get Started</h2>
            <Input 
              label="Name" 
              name="name" 
              type="text" 
              className="w-full mb-4" 
            />
            <Input 
              label="Email" 
              name="email" 
              type="email" 
              className="w-full mb-4" 
            />
            <Textarea 
              label="Message" 
              name="message" 
              rows={4} 
              className="w-full mb-4" 
            />
            <Button 
              type="submit" 
              className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg" 
            >
              Submit
            </Button>
          </Card>
        </form>
      </div>
    </div>
  );
};

export default Index;