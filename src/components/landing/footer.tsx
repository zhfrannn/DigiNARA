import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Logo } from "@/components/shared/logo";

export function Footer() {
  return (
    <footer className="bg-secondary/20 text-foreground">
      <div className="container mx-auto px-4 py-12 md:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="flex flex-col gap-4">
            <Logo />
            <p className="text-sm text-muted-foreground">
              "Dari Tangan Pengrajin, Untuk Dunia"
            </p>
            <div className="flex gap-4">
              <Link href="#" aria-label="Facebook">
                <Facebook className="h-6 w-6 text-muted-foreground hover:text-foreground" />
              </Link>
              <Link href="#" aria-label="Instagram">
                <Instagram className="h-6 w-6 text-muted-foreground hover:text-foreground" />
              </Link>
              <Link href="#" aria-label="Twitter">
                <Twitter className="h-6 w-6 text-muted-foreground hover:text-foreground" />
              </Link>
              <Link href="#" aria-label="YouTube">
                <Youtube className="h-6 w-6 text-muted-foreground hover:text-foreground" />
              </Link>
            </div>
          </div>
          <div>
            <h3 className="font-headline text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Tentang</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Cara Kerja</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Blog</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">FAQ</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Kontak</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-headline text-lg font-semibold mb-4">Untuk Pengrajin</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/dashboard" className="text-muted-foreground hover:text-foreground">Daftar</Link></li>
              <li><Link href="/dashboard/ai-tools" className="text-muted-foreground hover:text-foreground">Tools</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Panduan</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Webinar</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-headline text-lg font-semibold mb-4">Untuk Pembeli</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Belanja</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Kategori</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Tracking</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Bantuan</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="w-full md:w-1/2 lg:w-1/3">
              <h4 className="font-headline text-lg font-semibold">Daftar untuk Newsletter</h4>
              <p className="text-sm text-muted-foreground mt-1">Dapatkan info produk terbaru dan penawaran spesial.</p>
              <form className="mt-4 flex gap-2">
                <Input type="email" placeholder="Email Anda" className="flex-grow" />
                <Button type="submit">Daftar</Button>
              </form>
            </div>
            <p className="text-sm text-muted-foreground text-center md:text-right">
              © {new Date().getFullYear()} ASLI BUDAYA. All rights reserved. <br />
              <Link href="#" className="underline">Privacy Policy</Link> | <Link href="#" className="underline">Terms of Service</Link>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
