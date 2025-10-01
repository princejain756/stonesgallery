import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandSeparator,
} from "@/components/ui/command";
import { products } from "@/data/products";
import { blogPosts } from "@/data/blogPosts";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const SearchModal = ({ open, onOpenChange }: Props) => {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const quickLinks: { label: string; path: string }[] = [
    { label: "Home", path: "/" },
    { label: "About Us", path: "/#about" },
    { label: "Products", path: "/#products" },
    { label: "Gallery", path: "/gallery" },
    { label: "Blog", path: "/blog" },
    { label: "FAQ's", path: "/faqs" },
    { label: "Contact", path: "/#contact" },
    { label: "Services", path: "/services" },
  ];

  const goto = (path: string) => {
    onOpenChange(false);
    // For hash links, ensure smooth scroll after navigation
    if (path.includes("#")) {
      const [pathname, hash] = path.split("#");
      navigate(pathname || "/");
      setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 50);
      return;
    }
    navigate(path);
  };

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Search products, articles, or pages..." value={query} onValueChange={setQuery} />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>

        <CommandGroup heading="Quick Links">
          {quickLinks.map((l) => (
            <CommandItem key={l.path} value={`${l.label} ${l.path}`} onSelect={() => goto(l.path)}>
              {l.label}
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Products">
          {products.slice(0, 50).map((p) => (
            <CommandItem key={p.slug} value={`${p.name} ${p.category} ${p.tags?.join(" ") ?? ""}`} onSelect={() => goto(`/product/${p.slug}`)}>
              {p.name}
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandGroup heading="Articles">
          {blogPosts.slice(0, 50).map((b) => (
            <CommandItem key={b.slug} value={`${b.title} ${b.tags.join(" ")}`} onSelect={() => goto(`/blog/${b.slug}`)}>
              {b.title}
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
};

export default SearchModal;

