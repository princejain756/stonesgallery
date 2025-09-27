import { useMemo, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import BeadsRain from "@/components/BeadsRain";
import ProgressiveImg from "@/components/ProgressiveImg";
import WhatsAppRecipientSelector from "@/components/WhatsAppRecipientSelector";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Share2, Heart, ShieldCheck, Truck, Globe, Star, Maximize2, ArrowLeft } from "lucide-react";
import { categoryLabel, getProductBySlug, getRelatedProducts } from "@/data/products";
import SEO from "@/components/SEO";
import { SITE } from "@/lib/seo";

const ProductDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const product = useMemo(() => (slug ? getProductBySlug(slug) : undefined), [slug]);

  const [selectedSize, setSelectedSize] = useState<string | undefined>(product?.variants?.sizes?.[0]);
  const [selectedFinish, setSelectedFinish] = useState<string | undefined>(product?.variants?.finishes?.[0]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [viewerOpen, setViewerOpen] = useState(false);
  const [fav, setFav] = useState(false);

  const [waOpen, setWaOpen] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="max-w-5xl mx-auto px-6 py-24 text-center">
          <h1 className="text-3xl font-bold mb-4">Product not found</h1>
          <p className="text-muted-foreground mb-8">The item you’re looking for doesn’t exist or was moved.</p>
          <Button onClick={() => navigate(-1)} variant="outline" className="mr-3">
            <ArrowLeft className="h-4 w-4 mr-2" /> Back
          </Button>
          <Button asChild>
            <Link to="/gallery">Browse Gallery</Link>
          </Button>
        </main>
      </div>
    );
  }

  const related = getRelatedProducts(product, 4);

  const share = async () => {
    const url = window.location.href;
    const title = product.name;
    const text = `${product.name} – ${product.shortDescription}`;
    try {
      if (navigator.share) {
        await navigator.share({ title, text, url });
      } else {
        await navigator.clipboard.writeText(url);
        alert("Link copied to clipboard");
      }
    } catch (e) {
      // no-op
    }
  };

  const ratingStars = Array.from({ length: 5 }, (_, i) => i < Math.round(product.rating || 0));

  const whatsappInquiryData = {
    serviceName: product.name,
    serviceType: "Product Inquiry",
    message: `Hello, I'm interested in ${product.name} (${product.sku || "No SKU"}).\n\nVariant: ${
      selectedSize || "custom size"
    }${selectedFinish ? ", " + selectedFinish : ""}\nLead Time: ${product.leadTime || "TBD"}\nMade to Order: ${product.madeToOrder ? "Yes" : "No"}\n\nLink: ${window.location.href}`,
  };

  return (
    <div className="min-h-screen bg-background relative">
      <SEO
        title={product.name}
        description={product.shortDescription}
        canonicalPath={`/product/${product.slug}`}
        image={product.images?.[0] ? `${SITE.url}${product.images[0]}` : undefined}
        type="product"
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'Product',
            name: product.name,
            description: product.shortDescription || product.description,
            sku: product.sku,
            image: product.images?.map((i) => (i.startsWith('http') ? i : `${SITE.url}${i}`)),
            brand: { '@type': 'Brand', name: SITE.name },
            aggregateRating: product.rating
              ? {
                  '@type': 'AggregateRating',
                  ratingValue: product.rating,
                  reviewCount: product.reviewsCount || 0,
                }
              : undefined,
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
              { '@type': 'ListItem', position: 2, name: 'Gallery', item: `${SITE.url}/gallery` },
              { '@type': 'ListItem', position: 3, name: categoryLabel[product.category], item: `${SITE.url}/gallery` },
              { '@type': 'ListItem', position: 4, name: product.name, item: `${SITE.url}/product/${product.slug}` },
            ],
          },
        ]}
      />
      <BeadsRain density={1.5} />
      <Header />

      <main className="pt-16">
        {/* Top breadcrumb and meta */}
        <section className="bg-gradient-to-b from-primary/5 to-background py-6">
          <div className="max-w-7xl mx-auto px-6">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link to="/">Home</Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link to="/gallery">Gallery</Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link to="/gallery">{categoryLabel[product.category]}</Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>{product.name}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </section>

        {/* Main content */}
        <section className="py-10">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Gallery */}
            <div className="lg:col-span-7">
              <div className="relative group rounded-2xl overflow-hidden bg-muted/30 border">
                <button
                  className="absolute right-4 top-4 z-10 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/50 text-white backdrop-blur hover:bg-black/60"
                  onClick={() => setViewerOpen(true)}
                  aria-label="Open gallery viewer"
                >
                  <Maximize2 className="h-4 w-4" /> View
                </button>
                <ProgressiveImg
                  src={product.images[currentIndex]}
                  alt={product.name}
                  className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              {/* Thumbnails */}
              <div className="mt-4 grid grid-cols-4 gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentIndex(i)}
                    className={`relative rounded-xl overflow-hidden border ${
                      i === currentIndex ? "border-accent ring-2 ring-accent/30" : "border-transparent"
                    }`}
                    aria-label={`View image ${i + 1}`}
                  >
                    <ProgressiveImg src={img} alt={`${product.name} ${i + 1}`} className="w-full aspect-[4/3] object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Info panel */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h1 className="text-3xl md:text-4xl font-bold leading-tight">{product.name}</h1>
                    <div className="mt-2 flex items-center gap-3">
                      <Badge variant="secondary">{categoryLabel[product.category]}</Badge>
                      {product.sku && <span className="text-xs text-muted-foreground">SKU: {product.sku}</span>}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button size="icon" variant="outline" onClick={share}>
                            <Share2 className="h-4 w-4" />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>Share</TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                    <Button
                      size="icon"
                      variant={fav ? "default" : "outline"}
                      onClick={() => setFav((v) => !v)}
                      aria-pressed={fav}
                      aria-label="Add to wishlist"
                    >
                      <Heart className={`h-4 w-4 ${fav ? "fill-current" : ""}`} />
                    </Button>
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-3 text-sm">
                  <div className="flex items-center text-amber-500">
                    {ratingStars.map((filled, i) => (
                      <Star key={i} className={`h-4 w-4 ${filled ? "fill-amber-500" : "opacity-30"}`} />
                    ))}
                  </div>
                  {product.reviewsCount ? (
                    <span className="text-muted-foreground">{product.reviewsCount} reviews</span>
                  ) : null}
                </div>

                <p className="mt-4 text-lg text-muted-foreground">{product.shortDescription}</p>

                <div className="mt-6 p-4 rounded-xl bg-accent/10 border border-accent/30 flex items-center justify-between">
                  <div className="">
                    <div className="text-sm text-muted-foreground">Availability</div>
                    <div className="font-semibold">{product.madeToOrder ? "Made to Order" : "In Stock"}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground">Lead Time</div>
                    <div className="font-semibold">{product.leadTime || "2–6 weeks"}</div>
                  </div>
                </div>

                {/* Variants */}
                {(product.variants?.sizes || product.variants?.finishes) && (
                  <div className="mt-6 space-y-5">
                    {product.variants?.sizes?.length ? (
                      <div>
                        <div className="text-sm font-medium mb-2">Select Size</div>
                        <div className="flex flex-wrap gap-2">
                          {product.variants.sizes.map((s) => (
                            <button
                              key={s}
                              className={`px-3 py-2 rounded-lg border text-sm ${
                                selectedSize === s ? "bg-accent text-accent-foreground border-accent" : "hover:bg-muted"
                              }`}
                              onClick={() => setSelectedSize(s)}
                            >
                              {s}
                            </button>
                          ))}
                        </div>
                      </div>
                    ) : null}

                    {product.variants?.finishes?.length ? (
                      <div>
                        <div className="text-sm font-medium mb-2">Select Finish</div>
                        <div className="flex flex-wrap gap-2">
                          {product.variants.finishes.map((f) => (
                            <button
                              key={f}
                              className={`px-3 py-2 rounded-lg border text-sm ${
                                selectedFinish === f ? "bg-accent text-accent-foreground border-accent" : "hover:bg-muted"
                              }`}
                              onClick={() => setSelectedFinish(f)}
                            >
                              {f}
                            </button>
                          ))}
                        </div>
                      </div>
                    ) : null}
                  </div>
                )}

                {/* CTAs */}
                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <Button className="flex-1 text-base py-6" onClick={() => setWaOpen(true)}>
                    Enquire on WhatsApp
                  </Button>
                  <Button variant="outline" className="flex-1 text-base py-6" asChild>
                    <a href="#specs">View Specifications</a>
                  </Button>
                </div>

                {/* Trust badges */}
                <div className="mt-6 grid grid-cols-3 gap-3 text-center">
                  <div className="p-3 rounded-lg border bg-card/50">
                    <ShieldCheck className="h-5 w-5 mx-auto text-emerald-500" />
                    <div className="text-xs mt-1">Premium Quality</div>
                  </div>
                  <div className="p-3 rounded-lg border bg-card/50">
                    <Truck className="h-5 w-5 mx-auto text-cyan-500" />
                    <div className="text-xs mt-1">Global Shipping</div>
                  </div>
                  <div className="p-3 rounded-lg border bg-card/50">
                    <Globe className="h-5 w-5 mx-auto text-amber-500" />
                    <div className="text-xs mt-1">Custom Sizing</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Details tabs */}
        <section className="pb-14">
          <div className="max-w-7xl mx-auto px-6">
            <Tabs defaultValue="overview">
              <TabsList className="grid grid-cols-3 md:grid-cols-5 w-full">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="specs">Specifications</TabsTrigger>
                <TabsTrigger value="care">Care</TabsTrigger>
                <TabsTrigger value="custom">Customization</TabsTrigger>
                <TabsTrigger value="shipping">Shipping</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="mt-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <Card className="lg:col-span-2">
                    <CardContent className="p-6">
                      <h3 className="text-xl font-semibold mb-3">About this piece</h3>
                      <p className="text-muted-foreground leading-relaxed">{product.description}</p>
                      {product.features?.length ? (
                        <div className="mt-6">
                          <h4 className="font-medium mb-2">Highlights</h4>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {product.features.map((f) => (
                              <li key={f} className="flex items-center gap-2 text-sm">
                                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                                <span>{f}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : null}
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-6">
                      <h3 className="text-xl font-semibold mb-3">Why Dish Impex LLP</h3>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        <li>• Three generations of master craftsmen</li>
                        <li>• Premium stone selection and QC</li>
                        <li>• Global packing and shipping</li>
                        <li>• Custom design with 3D previews</li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="specs" className="mt-6" id="specs">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-4">Specifications</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {product.specs.height && (
                        <div className="p-4 rounded-lg border bg-card/50">
                          <div className="text-xs text-muted-foreground">Height</div>
                          <div className="font-medium">{product.specs.height}</div>
                        </div>
                      )}
                      {product.specs.width && (
                        <div className="p-4 rounded-lg border bg-card/50">
                          <div className="text-xs text-muted-foreground">Width</div>
                          <div className="font-medium">{product.specs.width}</div>
                        </div>
                      )}
                      {product.specs.depth && (
                        <div className="p-4 rounded-lg border bg-card/50">
                          <div className="text-xs text-muted-foreground">Depth</div>
                          <div className="font-medium">{product.specs.depth}</div>
                        </div>
                      )}
                      <div className="p-4 rounded-lg border bg-card/50">
                        <div className="text-xs text-muted-foreground">Material</div>
                        <div className="font-medium">{product.specs.material}</div>
                      </div>
                      {product.specs.finish && (
                        <div className="p-4 rounded-lg border bg-card/50">
                          <div className="text-xs text-muted-foreground">Finish</div>
                          <div className="font-medium">{product.specs.finish}</div>
                        </div>
                      )}
                      {product.specs.origin && (
                        <div className="p-4 rounded-lg border bg-card/50">
                          <div className="text-xs text-muted-foreground">Origin</div>
                          <div className="font-medium">{product.specs.origin}</div>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="care" className="mt-6">
                <Card>
                  <CardContent className="p-6 space-y-3 text-muted-foreground">
                    <h3 className="text-xl font-semibold text-foreground">Care & Maintenance</h3>
                    <p>Use pH-neutral cleaners. Avoid acids and abrasives. Wipe spills promptly and reseal surfaces as recommended.</p>
                    <p>For outdoor installations, periodic professional cleaning is advised.</p>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="custom" className="mt-6">
                <Card>
                  <CardContent className="p-6 space-y-4">
                    <h3 className="text-xl font-semibold">Customization</h3>
                    <p className="text-muted-foreground">We can tailor size, finish, and detailing to match your vision. Send your preferred dimensions and reference images for a bespoke quote.</p>
                    <Button onClick={() => setWaOpen(true)}>Send custom requirements via WhatsApp</Button>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="shipping" className="mt-6">
                <Card>
                  <CardContent className="p-6 space-y-3 text-muted-foreground">
                    <h3 className="text-xl font-semibold text-foreground">Shipping & Handling</h3>
                    <p>We ship globally with premium crating and insurance. Transit times vary by destination. White-glove delivery available on request.</p>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </section>

        {/* Related */}
        {related.length ? (
          <section className="pb-20">
            <div className="max-w-7xl mx-auto px-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-semibold">Related {categoryLabel[product.category]}</h3>
                <Separator className="flex-1 ml-6" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {related.map((rp) => (
                  <Link to={`/product/${rp.slug}`} key={rp.slug} className="group">
                    <div className="overflow-hidden rounded-xl border bg-card">
                      <ProgressiveImg src={rp.images[0]} alt={rp.name} className="aspect-[4/3] w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="mt-3 font-medium group-hover:text-accent">{rp.name}</div>
                    <div className="text-xs text-muted-foreground">{rp.priceLabel || "Price on Request"}</div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        ) : null}
      </main>

      {/* Fullscreen viewer */}
      <Dialog open={viewerOpen} onOpenChange={setViewerOpen}>
        <DialogContent className="max-w-4xl">
          <Carousel opts={{ align: "start", startIndex: currentIndex }}>
            <CarouselContent>
              {product.images.map((img, i) => (
                <CarouselItem key={i}>
                  <ProgressiveImg src={img} alt={`${product.name} ${i + 1}`} className="w-full aspect-[4/3] object-cover rounded-lg" />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </DialogContent>
      </Dialog>

      {/* WhatsApp selector */}
      <WhatsAppRecipientSelector
        isOpen={waOpen}
        onClose={() => setWaOpen(false)}
        onSelectRecipient={() => setWaOpen(false)}
        inquiryData={whatsappInquiryData}
      />

      {/* Sticky mobile bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-background/90 backdrop-blur border-t p-3 flex items-center gap-3 lg:hidden">
        <img src={product.images[0]} alt={`${product.name} thumbnail`} className="w-12 h-12 rounded object-cover border" />
        <div className="min-w-0 flex-1">
          <div className="text-sm font-medium truncate">{product.name}</div>
          <div className="text-xs text-muted-foreground">{product.priceLabel || "Price on Request"}</div>
        </div>
        <Button className="px-4" onClick={() => setWaOpen(true)}>Enquire</Button>
      </div>
    </div>
  );
};

export default ProductDetail;
