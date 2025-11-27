import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Heart } from "lucide-react";

export default function MessageCard() {
  return (
    <section className="relative py-20 sm:py-32 bg-gradient-to-b from-red-50 via-orange-50 to-amber-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <Card className="bg-white/80 backdrop-blur-sm border-2 border-amber-200 shadow-2xl overflow-hidden">
            <div className="p-8 sm:p-12 lg:p-16">
              {/* Decorative header */}
              <div className="flex items-center justify-center mb-8">
                <div className="h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent flex-1" />
                <Heart className="mx-4 text-red-500" size={32} fill="currentColor" />
                <div className="h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent flex-1" />
              </div>

              {/* Message content */}
              <div className="space-y-6 text-center">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-amber-900 mb-6">
                  Happy Thanksgiving
                </h2>

                <div className="space-y-4 text-lg sm:text-xl text-amber-800 leading-relaxed">
                  <p>
                    To our American friends celebrating today—we hope your 
                    Thanksgiving is filled with good food, great company, and 
                    moments worth remembering.
                  </p>

                  <p>
                    From all of us here in Canada, thanks for being excellent 
                    neighbors and partners. Here's to continued collaboration 
                    and friendship.
                  </p>

                  <p>
                    And enjoy the best part of Thanksgiving—having primetime NFL football all day. 🏈
                  </p>

                  <p className="font-medium text-red-700">
                    Enjoy the day with those who matter most.
                  </p>
                </div>

                {/* Signature */}
                <div className="pt-8 border-t border-amber-200 mt-8">
                  <p className="text-2xl font-semibold text-amber-900">
                    Cheers,
                  </p>
                  <p className="text-xl text-amber-700 mt-2">
                    The Tempo team 🍁
                  </p>
                </div>
              </div>

              {/* Decorative footer */}
              <div className="flex items-center justify-center mt-8">
                <div className="h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent flex-1" />
                <div className="mx-4 flex gap-2">
                  <div className="w-2 h-2 bg-orange-500 rounded-full" />
                  <div className="w-2 h-2 bg-red-500 rounded-full" />
                  <div className="w-2 h-2 bg-amber-500 rounded-full" />
                </div>
                <div className="h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent flex-1" />
              </div>
            </div>

            {/* Decorative corner elements */}
            <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-orange-200/30 to-transparent rounded-br-full" />
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-red-200/30 to-transparent rounded-tl-full" />
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
