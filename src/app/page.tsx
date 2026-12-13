import Image from "next/image";

const whatsappUrl =
  "https://wa.me/?text=Hello%2C%20I%20would%20like%20help%20ordering%20Oriflame%20products.";

function getWhatsAppProductUrl(productName: string, price: string) {
  const message = `Hello, I would like to order ${productName} (${price}).`;
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}

const collections = [
  { number: "01", name: "SKINCARE", tone: "bg-[#e5e9df]", shape: "bottle" },
  { number: "02", name: "FRAGRANCE", tone: "bg-[#eee3de]", shape: "perfume" },
  { number: "03", name: "MAKEUP", tone: "bg-[#eae5d9]", shape: "jar" },
  {
    number: "04",
    name: "WELLNESS & MORE",
    tone: "bg-[#dfe8e4]",
    shape: "circle",
  },
];

type Product = {
  name: string;
  category: string;
  price: string;
  tone: string;
  shape: string;
  image?: string;
  alt?: string;
};

const products: Product[] = [
  {
    name: "Love Nature Hydrating Gel Cleanser",
    category: "SKINCARE",
    price: "₦14,690",
    tone: "bg-[#eae5d9]",
    shape: "bottle",
  },
  {
    name: "Milk & Honey Gold Smoothing Sugar Scrub",
    category: "MILK & HONEY GOLD · BODY CARE",
    price: "₦23,990",
    tone: "bg-[#e3e9e0]",
    shape: "jar",
    image: "/images/products/milk-honey-gold.png",
    alt: "Oriflame Milk and Honey Gold Smoothing Sugar Scrub",
  },
  {
    name: "Feminelle Soothing Intimate Wash",
    category: "FEMINELLE · PERSONAL CARE",
    price: "₦14,990",
    tone: "bg-[#eee3df]",
    shape: "bottle",
    image: "/images/products/feminelle-intimate-wash.png",
    alt: "Oriflame Feminelle Soothing Intimate Wash",
  },
  {
    name: "Wellosophy Skin, Hair & Nail NutriComplex",
    category: "WELLOSOPHY · NUTRITION",
    price: "₦49,990",
    tone: "bg-[#e5e9df]",
    shape: "jar",
  },
];

function ProductVisual({
  shape = "bottle",
  large = false,
}: {
  shape?: string;
  large?: boolean;
}) {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
      {shape === "circle" ? (
        <div className="relative h-36 w-36 rounded-full bg-[#c4d3c6]">
          <div className="absolute bottom-0 right-0 h-20 w-20 rounded-full bg-[#f4f1e9]" />
        </div>
      ) : (
        <div
          className={`relative flex flex-col items-center ${
            shape === "jar" ? "mt-4" : ""
          }`}
        >
          <div
            className={`z-10 rounded-t-[3px] ${
              shape === "jar" ? "h-3 w-16" : "h-4 w-8"
            } bg-[#345143]`}
          />
          <div
            className={`relative flex items-center justify-center rounded-b-xl ${
              shape === "jar"
                ? "h-20 w-28 rounded-t-sm"
                : large
                  ? "h-52 w-24"
                  : "h-32 w-16"
            } ${shape === "jar" ? "bg-[#e5dccb]" : "bg-[#f2eee5]"} shadow-sm`}
          >
            <div className="flex h-8 w-4/5 flex-col items-center justify-center border border-[#e6dfd2] bg-[#faf8f1]">
              <span className="text-[5px] font-semibold tracking-wide text-[#425347]">
                ORIFLAME
              </span>
              <span className="mt-0.5 text-[3px] text-[#8c8a7e]">
                BEAUTY & WELLNESS
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[9px] font-medium tracking-[0.16em] text-[#74806f]">
      {children}
    </p>
  );
}

export default function Home() {
  return (
    <main className="overflow-hidden bg-[#f7f5ef] text-[#26352c]">
      {/* Announcement bar */}
      <div className="bg-[#334c3e] px-4 py-2 text-center text-[8px] tracking-[0.12em] text-white/90">
        ORIFLAME BEAUTY & WELLNESS | DISCOVER YOUR NEXT EVERYDAY FAVOURITE
      </div>

      {/* Navigation */}
      <header className="bg-[#f7f5ef]">
        <nav className="mx-auto flex max-w-[1320px] items-center justify-between px-6 py-5 lg:px-12">
          <a
            href="#home"
            className="font-serif text-3xl font-semibold tracking-tight text-[#385343]"
          >
            oriflame
          </a>

          <div className="hidden items-center gap-7 text-[10px] font-medium tracking-wide md:flex">
            <a href="#collections">SKINCARE</a>
            <a href="#collections">MAKEUP</a>
            <a href="#collections">FRAGRANCE</a>
            <a href="#collections">WELLNESS</a>
            <a href="#featured">THE EDIT</a>
          </div>

          <div className="flex items-center gap-4 text-[9px] tracking-wide">
            <a href="#featured" aria-label="Search or browse featured products">
              SEARCH
            </a>
            <a href="#contact">HELP</a>
            <a href={whatsappUrl} target="_blank" rel="noreferrer">
              BAG (00)
            </a>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section id="home" className="bg-[#e9eee5] px-6 py-16 md:py-24">
        <div className="mx-auto grid max-w-[1160px] items-center gap-12 md:grid-cols-2">
          <div>
            <SectionLabel>
              BEAUTY, CARE & WELLNESS — THOUGHTFULLY CURATED
            </SectionLabel>

            <h1 className="mt-8 max-w-xl font-serif text-5xl leading-[1.08] tracking-tight text-[#202b24] md:text-7xl">
              Your everyday
              <br />
              beauty ritual.
            </h1>

            <p className="mt-5 max-w-md text-sm leading-6 text-[#747a70]">
              Explore Oriflame skincare, body care, fragrance, makeup and
              wellness essentials — all in one place.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href="#collections"
                className="rounded-full bg-[#345143] px-8 py-4 text-[9px] font-semibold tracking-wide text-white transition hover:bg-[#263d31]"
              >
                EXPLORE THE COLLECTION
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="text-[10px] font-medium text-[#344c3d]"
              >
                Order directly via WhatsApp →
              </a>
            </div>
          </div>

          <div className="relative flex min-h-[340px] items-center justify-center md:min-h-[430px]">
            <div className="absolute h-[270px] w-[270px] rounded-full border-[30px] border-[#dce5d9] md:h-[370px] md:w-[370px]" />
            <div className="absolute bottom-8 left-10 h-16 w-12 rounded-full bg-[#c7d4c4]" />
            <div className="relative z-10 h-48 w-40 md:h-64 md:w-48">
              <ProductVisual large />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits strip */}
      <section className="border-b border-[#eeeae1] bg-white px-6 py-7">
        <div className="mx-auto grid max-w-[1160px] grid-cols-2 gap-7 md:grid-cols-4">
          {[
            ["✧", "Curated beauty", "Products worth discovering"],
            ["○", "Feel-good routines", "Simple, thoughtful care"],
            ["♡", "Personal service", "Help choosing favourites"],
            ["↗", "Easy ordering", "A smooth way to shop"],
          ].map(([icon, title, description]) => (
            <div key={title} className="flex items-start gap-3">
              <span className="text-xl text-[#b89b66]">{icon}</span>
              <div>
                <h3 className="text-[11px] font-semibold">{title}</h3>
                <p className="mt-1 text-[9px] text-[#929087]">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Collections */}
      <section id="collections" className="px-6 py-20 md:py-24">
        <div className="mx-auto max-w-[1160px]">
          <SectionLabel>EXPLORE THE EDIT</SectionLabel>
          <h2 className="mt-4 font-serif text-4xl md:text-5xl">
            Find your feel-good favourites.
          </h2>
          <p className="mt-2 text-xs text-[#85857b]">
            Explore skincare, body care, fragrance, makeup and wellness
            essentials from Oriflame.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {collections.map((item) => (
              <a href="#featured" key={item.number} className="group">
                <div className={`aspect-square rounded-md ${item.tone}`}>
                  <ProductVisual shape={item.shape} />
                </div>
                <p className="mt-3 text-[9px] text-[#88877d]">{item.number}</p>
                <h3 className="mt-1 text-[11px] font-semibold">{item.name}</h3>
                <p className="mt-2 text-[9px] font-semibold tracking-wide text-[#425747]">
                  SHOP NOW ↗
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Milk & Honey Gold collection showcase */}
      <section className="bg-[#eee7dc] px-6 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1160px] items-center gap-10 md:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-md">
            <Image
              src="/images/products/milk-honey-gold.png"
              alt="Oriflame Milk and Honey Gold body care collection"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div>
            <p className="text-[9px] tracking-[0.16em] text-[#88744f]">
              MILK & HONEY GOLD
            </p>
            <h2 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">
              A little indulgence in your everyday routine.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-[#77766b]">
              Discover the Milk & Honey Gold collection, featuring beautifully
              presented body-care essentials.
            </p>
            <a
              href="#featured"
              className="mt-7 inline-block rounded-full bg-[#345143] px-7 py-4 text-[9px] font-semibold tracking-wide text-white"
            >
              EXPLORE THE COLLECTION
            </a>
          </div>
        </div>
      </section>

      {/* Featured products */}
      <section id="featured" className="bg-white px-6 py-20 md:py-24">
        <div className="mx-auto max-w-[1160px]">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <SectionLabel>
                ORIFLAME PICKS · REAL PRODUCTS, REAL ROUTINES
              </SectionLabel>
              <h2 className="mt-4 font-serif text-4xl md:text-5xl">
                Find your next everyday essential.
              </h2>
              <p className="mt-2 text-xs text-[#85857b]">
                Explore selected Oriflame skincare, body care and wellness
                favourites.
              </p>
            </div>
            <a
              href="#collections"
              className="text-[9px] font-semibold tracking-wide"
            >
              BROWSE THE COLLECTION →
            </a>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-6">
            {products.map((product) => (
              <article key={product.name}>
                <div
                  className={`relative aspect-[4/5] overflow-hidden rounded-md ${product.tone}`}
                >
                  {product.image ? (
                    <Image
                      src={product.image}
                      alt={product.alt ?? product.name}
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-cover"
                    />
                  ) : (
                    <ProductVisual shape={product.shape} />
                  )}
                </div>

                <p className="mt-4 text-[8px] tracking-wide text-[#85857b]">
                  {product.category}
                </p>
                <h3 className="mt-2 font-serif text-base leading-snug">
                  {product.name}
                </h3>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[10px] font-semibold">
                    {product.price}
                  </span>
                  <a
                    href={getWhatsAppProductUrl(product.name, product.price)}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[8px] font-semibold tracking-wide text-[#405747]"
                  >
                    ORDER ON WHATSAPP ↗
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Brand philosophy */}
      <section className="bg-[#e9eee5] px-6 py-20 md:py-24">
        <div className="mx-auto grid max-w-[1160px] items-center gap-12 md:grid-cols-2">
          <div className="flex aspect-[5/4] items-center justify-center rounded-md bg-[#d5e0d4] p-10">
            <div className="flex h-56 w-56 items-center justify-center rounded-full bg-[#e9eee5]">
              <div className="relative h-40 w-28">
                <ProductVisual large />
              </div>
            </div>
          </div>

          <div>
            <SectionLabel>A BEAUTY PHILOSOPHY</SectionLabel>
            <h2 className="mt-5 max-w-md font-serif text-5xl leading-[1.1] md:text-6xl">
              Care that fits your everyday.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-[#73796f]">
              From simple skincare rituals to personal care, fragrance and
              wellness, discover products selected to make everyday routines
              feel a little more considered.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-block rounded-full bg-[#345143] px-7 py-4 text-[9px] font-semibold tracking-wide text-white"
            >
              ASK ABOUT A PRODUCT ON WHATSAPP
            </a>
          </div>
        </div>
      </section>

      {/* Shopping process */}
      <section className="bg-white px-6 py-20 md:py-24">
        <div className="mx-auto max-w-[1160px]">
          <SectionLabel>MORE THAN A PRODUCT LIST</SectionLabel>
          <h2 className="mt-4 font-serif text-3xl leading-tight md:text-4xl">
            A simpler way to discover the products you love.
          </h2>

          <div className="mt-9 grid gap-8 md:grid-cols-3 md:gap-10">
            {[
              [
                "01",
                "Explore with confidence",
                "Clear product details to help you choose.",
              ],
              [
                "02",
                "Personalised assistance",
                "Need help? Ask a question before ordering.",
              ],
              [
                "03",
                "Order on WhatsApp",
                "Send your selection directly to the client.",
              ],
            ].map(([number, title, description]) => (
              <div key={number} className="border-t border-[#e9e5dc] pt-5">
                <p className="text-[9px] text-[#b79b69]">{number}</p>
                <h3 className="mt-3 font-serif text-lg">{title}</h3>
                <p className="mt-2 text-xs leading-6 text-[#85857b]">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial quote */}
      <section className="bg-[#f2e8e4] px-6 py-24 text-center md:py-28">
        <h2 className="mx-auto max-w-3xl font-serif text-3xl leading-snug md:text-4xl">
          Good care is not about doing more. It is about finding the products
          and routines that work for your everyday.
        </h2>
        <p className="mt-4 text-[8px] tracking-[0.2em] text-[#8a8178]">
          A MORE THOUGHTFUL BEAUTY ROUTINE
        </p>
      </section>

      {/* WhatsApp CTA */}
      <section
        id="contact"
        className="bg-[#334c3e] px-6 py-20 text-white md:py-24"
      >
        <div className="mx-auto grid max-w-[1160px] items-center gap-8 md:grid-cols-2">
          <div>
            <SectionLabel>YOUR NEXT FAVOURITE IS WAITING</SectionLabel>
            <h2 className="mt-5 max-w-lg font-serif text-4xl leading-tight md:text-5xl">
              Find your next
              <br />
              everyday favourite.
            </h2>
          </div>
          <div className="md:pl-10">
            <p className="max-w-sm text-sm leading-7 text-white/70">
              Browse the collection, ask for product guidance and place your
              order directly through WhatsApp.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-block rounded-full bg-white px-8 py-4 text-[9px] font-semibold tracking-wide text-[#334c3e]"
            >
              ORDER VIA WHATSAPP
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#f7f5ef] px-6 py-14">
        <div className="mx-auto max-w-[1160px]">
          <div className="grid gap-10 md:grid-cols-3">
            <div>
              <a
                href="#home"
                className="font-serif text-3xl font-semibold text-[#385343]"
              >
                Oriflame
                <br />
                Beauty
                <br />
                Wellness
              </a>
              <p className="mt-3 max-w-xs text-xs leading-6 text-[#85857b]">
                Your destination for skincare, body care, fragrance, makeup and
                wellness essentials.
              </p>
            </div>

            <div>
              <h3 className="text-[9px] font-semibold tracking-wide">
                EXPLORE
              </h3>
              <div className="mt-4 flex flex-col gap-2 text-xs text-[#77796f]">
                <a href="#collections">Skincare</a>
                <a href="#collections">Fragrance</a>
                <a href="#collections">Makeup</a>
                <a href="#collections">Wellness & more</a>
              </div>
            </div>

            <div>
              <h3 className="text-[9px] font-semibold tracking-wide">
                NEED A HAND?
              </h3>
              <div className="mt-4 flex flex-col gap-2 text-xs text-[#77796f]">
                <a href="#contact">Product questions</a>
                <a href="#contact">Current prices & availability</a>
                <a href={whatsappUrl} target="_blank" rel="noreferrer">
                  Order via WhatsApp
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col justify-between gap-4 border-t border-[#e8e4da] pt-6 text-[8px] text-[#85857b] md:flex-row">
            <p>
              Product names, sizes and prices are based on the supplied Oriflame
              Nigeria catalogue. Availability and prices may change.
            </p>
            <div className="flex gap-4 font-semibold tracking-wide text-[#405747]">
              <a href="#home">BACK TO TOP</a>
              <a href={whatsappUrl} target="_blank" rel="noreferrer">
                WHATSAPP
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
