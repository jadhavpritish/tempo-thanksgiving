import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Share2, ExternalLink } from "lucide-react";

export default function Footer() {
  const handleShare = async () => {
    const shareData = {
      title: "Happy Thanksgiving from Canada",
      text: "Sending warm Thanksgiving wishes from your friends in Canada! 🍁",
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        // Fallback: copy to clipboard
        await navigator.clipboard.writeText(window.location.href);
        alert("Link copied to clipboard!");
      }
    } catch (err) {
      console.log("Error sharing:", err);
    }
  };

  const handleVisitTempo = () => {
    window.open("https://tempo.new", "_blank");
  };

  return (
    <footer className="relative py-16 sm:py-20 bg-gradient-to-b from-amber-50 to-orange-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          {/* CTA Section */}
          <div className="space-y-6 mb-12">
            <h3 className="text-2xl sm:text-3xl font-bold text-amber-900">
              Share the Warmth
            </h3>
            <p className="text-lg text-amber-800">
              Spread the Thanksgiving spirit with friends and family
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                onClick={handleShare}
                size="lg"
                className="bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 group"
              >
                <Share2 className="mr-2 group-hover:scale-110 transition-transform" />
                Share This Page
              </Button>

              <Button
                onClick={handleVisitTempo}
                size="lg"
                variant="outline"
                className="border-2 border-amber-600 text-amber-900 hover:bg-amber-50 shadow-md hover:shadow-lg transition-all duration-300 group"
              >
                Visit Tempo
                <ExternalLink className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>

          {/* Divider */}
          <div className="flex items-center justify-center my-8">
            <div className="h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent w-full max-w-md" />
          </div>

          {/* Footer info */}
          <div className="space-y-4">
            <p className="text-amber-800 text-sm sm:text-base">
              Made with ❤️ by the Tempo team
            </p>
            <p className="text-amber-700 text-xs sm:text-sm">
              © {new Date().getFullYear()} Tempo. Celebrating friendship across borders.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Decorative bottom wave */}
      <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-orange-500 via-red-500 to-amber-500" />
    </footer>
  );
}
