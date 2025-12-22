/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../components/ui/tabs";
import { Card, CardContent } from "../components/ui/card";
import { PlayCircle, Image as ImageIcon, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { getGallery } from "../service/api";
import patternBg from "../assets/bg.png";

const IMAGE_BASE_URL = "http://localhost:5050/courses";

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [galleryImages, setGalleryImages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getGallery("courses")
      .then((data) => {
        setGalleryImages(data || []);
      })
      .catch((err) => {
        console.error("Gallery fetch error:", err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <>
      {/* ================= HEADER ================= */}
      <div className="relative w-full bg-primary py-20 overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url(${patternBg})`,
            backgroundSize: "300px",
          }}
        />
        <div className="container mx-auto relative z-10 px-4 md:px-6 text-center">
          <h1 className="text-4xl font-heading font-bold text-primary-foreground mb-4">
            Media Gallery
          </h1>
          <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
            Witness the progress of our students and the vibrant activities at
            our academy
          </p>
        </div>
      </div>

      {/* ================= CONTENT ================= */}
      <div className="container mx-auto px-4 md:px-6 py-12">
        <Tabs defaultValue="recitations" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-12">
            <TabsTrigger value="recitations">Student Recitations</TabsTrigger>
            <TabsTrigger value="photos">Event Photos</TabsTrigger>
          </TabsList>

          {/* ================= RECITATIONS ================= */}
          <TabsContent value="recitations" className="space-y-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <Card
                  key={item}
                  className="overflow-hidden group cursor-pointer hover:shadow-lg transition-all"
                >
                  <div className="aspect-video bg-muted relative flex items-center justify-center group-hover:bg-muted/80 transition-colors">
                    <PlayCircle className="h-16 w-16 text-primary opacity-80 group-hover:scale-110 transition-transform" />
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-bold text-lg mb-1">Surah Al-Fatiha</h3>
                    <p className="text-sm text-muted-foreground">
                      Recited by: Student Name {item}
                    </p>
                    <p className="text-xs text-secondary mt-2">
                      Level: Intermediate
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* ================= PHOTOS ================= */}
          <TabsContent value="photos">
            {loading ? (
              <p className="text-center text-muted-foreground">
                Loading gallery...
              </p>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
                className="grid md:grid-cols-3 lg:grid-cols-4 gap-4"
              >
                {galleryImages.map((img, i) => (
                  <motion.div
                    key={img}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                    className="group relative overflow-hidden rounded-xl shadow-md hover:shadow-xl cursor-pointer h-64 sm:h-56 md:h-64"
                    onClick={() => setSelectedImage(`${IMAGE_BASE_URL}/${img}`)}
                  >
                    <img
                      src={`${IMAGE_BASE_URL}/${img}`}
                      alt="Gallery"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />

                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                      <ImageIcon className="h-8 w-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}

            <p className="text-center text-muted-foreground mt-8">
              More photos coming soon...
            </p>
          </TabsContent>
        </Tabs>
      </div>

      {/* ================= FULLSCREEN VIEW ================= */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative max-w-5xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage}
                alt="Gallery View"
                className="w-full h-auto rounded-xl shadow-2xl"
              />

              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 w-11 h-11 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-gray-100"
              >
                <X className="w-6 h-6 text-black" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
