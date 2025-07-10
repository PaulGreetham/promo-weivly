"use client";

import Image from "next/image";
import { useState } from "react";
 import { Mail } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TermsContent } from "@/data/terms";
import { PrivacyContent } from "@/data/privacy";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#144650] flex items-center justify-center p-4">
      <div className="max-w-2xl mx-auto text-center space-y-8">
        {/* Logo */}
        <div className="flex flex-col items-center space-y-6">
          <Image
            src="/logo.svg"
            alt="Company Logo"
            width={240}
            height={240}
            priority
            className="rounded-lg"
          />
          
          {/* Crystal Football Text */}
          <h1 className="font-[family-name:var(--font-poppins)] text-4xl md:text-5xl font-bold tracking-wide text-white">
            <span>Crystal </span>
            <span>Football</span>
          </h1>
        </div>

        {/* App Store Badge */}
        <div className="flex justify-center pt-6">
          <a 
            href="https://apps.apple.com/nl/app/crystal-football/id6748298242?l=en-GB"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-transform hover:scale-105"
          >
            <Image
              src="/black-apple-button.svg"
              alt="Download on the App Store"
              width={180}
              height={54}
              className="w-auto h-12 md:h-14"
            />
          </a>
        </div>

        {/* Support and Legal */}
        <div className="pt-8 space-y-4">
          {/* Support Email */}
          <div className="flex justify-center items-center">
            <a 
              href="mailto:info@vertechx-collective.com" 
              className="text-white/80 hover:text-white transition-colors flex items-center gap-2 p-2 rounded-lg hover:bg-white/10"
              title="Contact support: info@vertechx-collective.com"
            >
              <span className="text-m">Contact Support</span>
              <Mail size={20} />
            </a>
          </div>

          {/* Terms & Privacy Link */}
          <button
            onClick={() => setIsModalOpen(true)}
            className="text-white/80 hover:text-white transition-colors text-m underline"
          >
            Terms, Conditions & Privacy Policy
          </button>
        </div>
      </div>

      {/* Terms & Privacy Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-hidden">
          <DialogHeader>
            <DialogTitle>Legal Information</DialogTitle>
          </DialogHeader>
          
          <Tabs defaultValue="terms" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="terms">Terms & Conditions</TabsTrigger>
              <TabsTrigger value="privacy">Privacy Policy</TabsTrigger>
            </TabsList>
            
            <TabsContent value="terms" className="mt-4 max-h-[60vh] overflow-y-auto">
              <TermsContent />
            </TabsContent>
            
            <TabsContent value="privacy" className="mt-4 max-h-[60vh] overflow-y-auto">
              <PrivacyContent />
            </TabsContent>
          </Tabs>
        </DialogContent>
      </Dialog>
    </div>
  );
}
