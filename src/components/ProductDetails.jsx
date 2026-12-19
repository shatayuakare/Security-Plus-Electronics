import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { motion, AnimatePresence } from "motion/react";
import { Heart, LoaderCircle, Plus, Share2, ShoppingBag, X } from "lucide-react";
import { BRAND_API, PRODUCT_API } from "../utils/Constant";
import parse from "html-react-parser";
import "../products.css";

const fadeInUp = {
    initial: { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
};

const formatPrice = (amount) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0, }).format(Number(amount) || 0);

export default function ProductDetails({
    inquiryList = [],
    setInquiryList,
    setToastMessage,
    wishlist = [],
    toggleWishlist,
}) {
    const { slug } = useParams();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [currentImage, setCurrentImage] = useState(0);

    const [brands, setBrands] = useState([{
        "id": 1982,
        "name": "ARTIS",
        "slug": "artis",
        "description": "",
        "parent": 0,
        "count": 5,
        "image": {
            "id": 9855,
            "src": "https://woston.in/wp-content/uploads/2026/06/artis-logo.avif",
            "thumbnail": "https://woston.in/wp-content/uploads/2026/06/artis-logo.avif",
            "srcset": "",
            "sizes": "(max-width: 240px) 100vw, 240px",
            "thumbnail_srcset": "",
            "thumbnail_sizes": "(max-width: 240px) 100vw, 240px",
            "name": "artis logo",
            "alt": "Artis Logo"
        },
        "review_count": 0,
        "permalink": "https://woston.in/brands/artis/"
    },]);

    const fetchBrands = async () => {
        await axios(`${BRAND_API}`).then(res => setBrands(res.data)).catch(e => console.error(e))
    }

    useEffect(() => {
        fetchBrands();
    }, [])

    useEffect(() => {
        window.scrollTo(0, 0);
        setCurrentImage(0);
    }, [slug]);

    useEffect(() => {
        const controller = new AbortController();

        const fetchProduct = async () => {
            try {
                setLoading(true);
                setError("");
                setProduct(null);

                const response = await axios.get(PRODUCT_API, {
                    params: { slug },
                    signal: controller.signal,
                    timeout: 15000,
                });

                const results = Array.isArray(response.data) ? response.data : [];
                const matchedProduct = results.find((item) => item.slug === slug);

                if (!matchedProduct) {
                    setError("Product not found.");
                    return;
                }

                setProduct(matchedProduct);
            } catch (err) {
                if (err.code === "ERR_CANCELED") return;

                console.error("Product Details Error:", err);
                setError("Unable to load product details. Please try again.");
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        fetchProduct();

        return () => controller.abort();
    }, [slug]);

    const handleShareProduct = async () => {
        if (!product) return;

        const shareUrl = window.location.href;
        const shareText = `${product.name} available at Security Plus Electronics, Nagpur.`;

        try {
            if (navigator.share) {
                await navigator.share({
                    title: product.name,
                    text: shareText,
                    url: shareUrl,
                });
                return;
            }

            await navigator.clipboard.writeText(`${shareText}\n${shareUrl}`);
            setToastMessage?.("Product link copied to clipboard.");
        } catch (err) {
            if (err?.name !== "AbortError") {
                setToastMessage?.("Unable to share this product right now.");
            }
        }
    };

    if (loading) {
        return (
            <div className="min-h-[70vh] flex items-center justify-center bg-slate-50">
                <LoaderCircle className="w-8 h-8 animate-spin text-primary" />
                <span className="ml-3 text-sm text-slate-600">Loading product details...</span>
            </div>
        );
    }
    if (error || !product) {
        return (
            <section className="min-h-[70vh] flex flex-col items-center justify-center px-6 bg-slate-50 text-center">
                <h1 className="text-2xl font-extrabold uppercase tracking-wide text-slate-900">Product Not Found</h1>
                <p className="text-sm text-slate-600 mt-3 max-w-md">{error || "This product is currently unavailable."}</p>
                <Link to="/products" className="mt-6 px-6 py-3 bg-primary hover:bg-primary-hover text-white rounded-xl text-xs font-bold uppercase tracking-wider">
                    Back to Products
                </Link>
            </section>
        );
    }

    const images = Array.isArray(product.images) ? product.images : [];
    const activeImage = images[currentImage] || images[0];
    const brandName = product.brands?.[0]?.name;
    const categoryName = product.categories?.[0]?.name;
    const badge = [brandName, categoryName].filter(Boolean).join(" - ") || "Product";
    const salePrice = Number(product.prices?.sale_price || 0);
    const regularPrice = Number(product.prices?.regular_price || product.prices?.price || 0);
    const displayPrice = salePrice || regularPrice;
    const showSale = Boolean(product.on_sale && salePrice && regularPrice && salePrice < regularPrice);
    const inInquiry = inquiryList.some((item) => item.id === product.id);
    const saved = wishlist.includes(product.id);
    const rating = Number(product.average_rating);

    return (
        <main className="min-h-screen bg-slate-50 md:py-6 px-4 sm:px-6">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="grid grid-cols-1 lg:grid-cols-12 bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm"
                >
                    <div className="lg:col-span-5 bg-slate-50 border-b lg:border-b-0 lg:border-r border-slate-100 p-4 md:p-6 flex flex-col gap-4">
                        <div className="flex items-center justify-between gap-3 ">
                            <span className="uppercase text-[12px] font-bold tracking-wide border border-sky-100 px-2 py-1 bg-sky-50 text-sky-700 rounded-lg">
                                {badge}
                            </span>
                            {rating > 0 && (
                                <span className="text-xs font-bold text-slate-700 shrink-0">⭐ {rating.toFixed(1)} / 5</span>
                            )}
                        </div>

                        <div className="relative aspect-square rounded-xl overflow-hidden bg-white">
                            <AnimatePresence mode="wait">
                                {activeImage && (
                                    <motion.img
                                        key={activeImage.id || activeImage.src}
                                        src={activeImage.src}
                                        alt={activeImage.alt || product.name}
                                        initial={{ opacity: 0, scale: 0.98 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ duration: 0.35 }}
                                        className="object-cover shadow-lg rounded-xl aspect-square w-full h-full"
                                        loading="eager"
                                        decoding="async"
                                        fetchPriority="high"
                                    />
                                )}
                            </AnimatePresence>

                            <div className="absolute top-2.5 left-2.5 z-20 overflow-hidden backdrop-blur-md rounded-full shadow-sm transition-all duration-300 hover:scale-110">
                                {brands.map((brand) =>
                                    brand.name === product?.brands?.[0]?.name ? (
                                        <img
                                            className="h-8 md:h-10 aspect-square"
                                            key={brand?.id}
                                            src={brand?.image?.src}
                                            alt={brand?.image?.alt}
                                        />
                                    ) : null
                                )}
                            </div>

                            {toggleWishlist && (
                                <button
                                    type="button"
                                    aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
                                    onClick={() => toggleWishlist(product.id)}
                                    className="absolute top-3 right-3 h-10 w-10 bg-white/90 hover:bg-white rounded-full border border-slate-100 shadow-sm flex items-center justify-center cursor-pointer"
                                >
                                    <Heart className={`h-5 w-5 ${saved ? "fill-rose-500 text-rose-500" : "text-slate-500"}`} />
                                </button>
                            )}

                            {product.on_sale && (
                                <span className="absolute bottom-3 left-3 text-[10px] font-bold uppercase tracking-wider bg-primary text-white px-2.5 py-1 rounded-md">
                                    Sale
                                </span>
                            )}
                        </div>

                        {images.length > 1 && (
                            <div className="flex gap-2 overflow-x-auto select-none pb-1">
                                {images.map((img, idx) => (
                                    <button
                                        key={img.id || idx}
                                        type="button"
                                        onClick={() => setCurrentImage(idx)}
                                        className={`shrink-0 h-16 w-16 rounded-lg border overflow-hidden cursor-pointer ${currentImage === idx ? "border-primary border-2" : "border-sky-100"}`}
                                        aria-label={`Show image ${idx + 1}`}
                                    >
                                        <img src={img.thumbnail || img.src} alt={img.alt || product.name} className="h-full w-full object-cover" loading="lazy" decoding="async" />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="lg:col-span-7 p-5 md:p-8 flex flex-col justify-center">
                        <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 uppercase tracking-tight leading-tight font-sans">
                            {parse(product.name || "")}
                        </h1>

                        {displayPrice > 0 && (
                            <div className="mt-4 flex items-end gap-3">
                                <span className="text-2xl font-extrabold text-primary tracking-wide">
                                    {formatPrice(showSale ? salePrice : displayPrice)}/-
                                </span>
                                {showSale && (
                                    <span className="text-sm text-slate-400 line-through mb-1">{formatPrice(regularPrice)}</span>
                                )}
                            </div>
                        )}

                        {product.sku && (
                            <p className="mt-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">SKU:- {product.sku}</p>
                        )}

                        <div className="mt-5">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-2">About Product</span>
                            <div className="text-sm text-slate-600 [&_li]:ms-7  [&_h2]:font-extrabold [&_h2]:pt-6 [&_h2]:text-2xl leading-relaxed product-short-description [&_h2]:uppercase [&_h2]:tracking-wide [&_h2]:text-slate-900">
                                {parse(product.short_description || "")}
                            </div>
                        </div>

                        <div className="mt-8 pt-5 border-t border-slate-100 flex flex-wrap gap-3">
                            {setInquiryList && (
                                inInquiry ? (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setInquiryList((prev) => prev.filter((item) => item.id !== product.id));
                                            setToastMessage?.(`Removed ${product.name} from your inquiry list.`);
                                        }}
                                        className="flex-1 min-w-40 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-100 py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wide flex items-center justify-center gap-2 cursor-pointer"
                                    >
                                        <X className="h-4 w-4" />
                                        Remove Inquiry
                                    </button>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setInquiryList((prev) => (prev.some((item) => item.id === product.id) ? prev : [...prev, product]));
                                            setToastMessage?.(`Added ${product.name} to your inquiry list.`);
                                        }}
                                        className="flex-1 min-w-40 bg-primary hover:bg-primary-hover text-white py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wide flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-sky-100"
                                    >
                                        <Plus className="h-4 w-4" />
                                        Add to Inquiry
                                    </button>
                                )
                            )}

                            {product.permalink && (
                                <Link
                                    to={product.permalink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-1 min-w-36 text-primary hover:text-white hover:bg-primary-hover px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wide flex items-center justify-center gap-2 border border-primary"
                                >
                                    <ShoppingBag className="h-4 w-4" />
                                    Buy Now
                                </Link>
                            )}

                            <button
                                type="button"
                                onClick={handleShareProduct}
                                aria-label="Share product"
                                className="bg-slate-100 hover:bg-slate-200 text-slate-700 p-3 rounded-xl border border-slate-200 cursor-pointer"
                            >
                                <Share2 className="h-4 w-4" />
                            </button>
                        </div>
                    </div>
                </motion.div>

                {product.description && (
                    <motion.section {...fadeInUp} className="mt-8 bg-white border border-slate-200 rounded-2xl p-6 md:p-10 shadow-sm">
                        <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-sky-600">Specifications</span>
                        <h2 className="text-xl md:text-2xl font-extrabold uppercase tracking-wide text-slate-900 mt-2 mb-6">Product Description</h2>
                        <div
                            className="product-description text-sm text-slate-700 leading-8  [&_h2]:text-2xl
                                [&_h2]:sm:text-3xl
                                [&_h2]:font-extrabold
                                [&_h2]:tracking-tight
                                [&_h2]:text-[#0B1F4D]
                                [&_h2]:mt-14
                                [&_h2]:mb-6

                                [&_h3]:text-xl
                                [&_h3]:font-bold
                                [&_h3]:text-[#0B1F4D]
                                [&_h3]:mt-10
                                [&_h3]:mb-4

                                [&_h4]:text-lg
                                [&_h4]:font-bold
                                [&_h4]:text-[#0B1F4D]
                                [&_h4]:mt-8
                                [&_h4]:mb-3

                                [&_p]:mb-7

                                [&_ul]:list-disc
                                [&_ul]:pl-6
                                [&_ul]:mb-7

                                [&_ol]:list-decimal
                                [&_ol]:pl-6
                                [&_ol]:mb-7

                                [&_li]:pl-2
                                [&_li]:mb-3

                                [&_a]:text-sky-700
                                [&_a]:font-semibold
                                [&_a]:underline
                                [&_a]:underline-offset-4
                                [&_a:hover]:text-sky-500

                                [&_strong]:font-bold
                                [&_strong]:text-[#0B1F4D]

                                [&_blockquote]:my-10
                                [&_blockquote]:border-l-[3px]
                                [&_blockquote]:border-sky-500
                                [&_blockquote]:bg-white
                                [&_blockquote]:px-6
                                [&_blockquote]:py-5
                                [&_blockquote]:rounded-r-xl
                                [&_blockquote]:text-[#0B1F4D]
                                [&_blockquote]:font-medium

                                [&_figure]:my-10
                                [&_figure]:overflow-hidden
                                [&_figure]:rounded-2xl

                                [&_img]:max-w-full
                                [&_img]:h-auto
                                [&_img]:rounded-xl
                                [&_img]:my-8

                                [&_figcaption]:text-xs
                                [&_figcaption]:text-slate-400
                                [&_figcaption]:text-center
                                [&_figcaption]:mt-3

                                [&_table]:w-full
                                [&_table]:border-collapse
                                [&_table]:my-8

                                [&_th]:bg-[#0B1F4D]
                                [&_th]:text-white
                                [&_th]:p-3
                                [&_th]:text-left

                                [&_td]:border
                                [&_td]:border-slate-200
                                [&_td]:p-3

                                [&_hr]:my-10
                                [&_hr]:border-slate-200">
                            {parse(product.description)}
                        </div>
                    </motion.section>
                )}
            </div>
        </main>
    );
}
