import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";
import { motion } from "framer-motion";

interface CallNoticeProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function CallNotice({ open, onOpenChange }: CallNoticeProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-white border-neutral-200 max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl text-[#121212] tracking-wide">
            ORDER BY PHONE
          </DialogTitle>
          <DialogDescription className="text-neutral-500 text-sm pt-2">
            To place a takeout order or reserve a live teppanyaki table, please call us directly at:
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col items-center gap-4 pt-2">
          <motion.a
            href="tel:7146950030"
            className="w-full"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Button className="bg-[#E64A19] hover:bg-[#d14315] text-white font-semibold rounded-md w-full py-6 h-auto text-lg flex items-center justify-center gap-2 transition-all duration-200">
              <Phone className="w-5 h-5" />
              (714) 695-0030
            </Button>
          </motion.a>
          <Button
            variant="ghost"
            onClick={() => onOpenChange(false)}
            className="text-neutral-400 hover:text-neutral-600 text-sm"
          >
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}