
import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import {
    ArrowLeft,
    CalendarDays,
    Clock3,
    UserRound,
    Share2,
    ArrowUp,
    BookOpen,
    Check,
} from "lucide-react";
import {
    motion
} from "motion/react";

const WORDPRESS_API =
    "https://woston.in/?rest_route=%2Fwp%2Fv2%2Fposts";

const stripHTML = (html = "") => {
    if (typeof window === "undefined") {
        return html.replace(/<[^>]*>/g, "").trim();
    }

    const doc = new DOMParser().parseFromString(html, "text/html");
    return doc.body.textContent?.trim() || "";
};

const formatDate = (date) => {
    if (!date) return "Recently published";

    return new Date(date).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "long",
        year: "numeric",
    });
};

const calculateReadTime = (html = "") => {
    const words = stripHTML(html).split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.ceil(words / 200));
};

export default function ArticleDetails() {
    const { slug } = useParams();

    const heroRef = useRef(null);

    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [copied, setCopied] = useState(false);

    // Scroll to top when article changes
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "instant" });
    }, [slug]);

    // Fetch article by slug
    useEffect(() => {
        const controller = new AbortController();

        const fetchArticle = async () => {
            try {
                setLoading(true);
                setError("");
                setPost(null);

                const response = await axios.get(WORDPRESS_API, {
                    params: {
                        slug,
                        _embed: 1,
                        status: "publish",
                    },
                    signal: controller.signal,
                    timeout: 15000,
                });

                const articles = Array.isArray(response.data)
                    ? response.data
                    : [];

                const article = articles.find(
                    (item) => item.slug === slug
                );

                if (!article) {
                    setError("Article not found.");
                    return;
                }

                setPost(article);
            } catch (err) {
                if (err.code === "ERR_CANCELED") return;

                console.error("Article Details Error:", err);
                setError("Unable to load this article. Please try again.");
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        fetchArticle();

        return () => controller.abort();
    }, [slug]);

    // Dynamic SEO title and description
    useEffect(() => {
        if (!post) return;

        const title = stripHTML(post.title?.rendered || "Article");

        const description = stripHTML(
            post.excerpt?.rendered || post.content?.rendered || ""
        ).slice(0, 155);

        const previousTitle = document.title;
        document.title = `${title} | Security Plus Electronics`;

        let descriptionTag = document.querySelector(
            'meta[name="description"]'
        );

        const createdDescriptionTag = !descriptionTag;

        if (!descriptionTag) {
            descriptionTag = document.createElement("meta");
            descriptionTag.setAttribute("name", "description");
            document.head.appendChild(descriptionTag);
        }

        const previousDescription =
            descriptionTag.getAttribute("content");

        descriptionTag.setAttribute("content", description);

        return () => {
            document.title = previousTitle;

            if (createdDescriptionTag) {
                descriptionTag.remove();
            } else if (previousDescription !== null) {
                descriptionTag.setAttribute(
                    "content",
                    previousDescription
                );
            }
        };
    }, [post]);

    const handleShare = async () => {
        if (!post) return;

        const title = stripHTML(post.title?.rendered || "");
        const url = window.location.href;

        try {
            if (navigator.share) {
                await navigator.share({
                    title,
                    text: `${title} | Security Plus Electronics`,
                    url,
                });
                return;
            }

            await navigator.clipboard.writeText(url);
            setCopied(true);

            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            if (err?.name !== "AbortError") {
                console.error("Share failed:", err);
            }
        }
    };

    const handleScrollTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    if (loading) {
        return (
            <main className="min-h-[70vh] flex flex-col items-center justify-center bg-[#F5F7FA]">
                <div className="w-12 h-12 rounded-full border-2 border-slate-200 border-t-sky-500 animate-spin" />
                <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
                    Loading Article
                </p>
            </main>
        );
    }

    if (error || !post) {
        return (
            <main className="min-h-[70vh] flex flex-col items-center justify-center bg-[#F5F7FA] px-6 text-center">
                <BookOpen size={42} className="text-slate-300 mb-5" />

                <h1 className="text-2xl font-extrabold text-[#0B1F4D]">
                    Article Not Found
                </h1>

                <p className="text-sm text-slate-500 mt-3 max-w-md">
                    {error || "This article is currently unavailable."}
                </p>

                <Link
                    to="/articles"
                    className="mt-7 inline-flex items-center gap-2 bg-[#0B1F4D] hover:bg-sky-700 text-white px-6 py-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors"
                >
                    <ArrowLeft size={15} />
                    Back to Articles
                </Link>
            </main>
        );
    }

    const title = stripHTML(post.title?.rendered || "");
    const content = post.content?.rendered || "";

    const featuredImage =
        post._embedded?.["wp:featuredmedia"]?.[0]?.source_url || "";

    const imageAlt =
        post._embedded?.["wp:featuredmedia"]?.[0]?.alt_text || title;

    const author =
        post._embedded?.author?.[0]?.name || "Security Plus Editorial Team";

    const readTime = calculateReadTime(content);

    return (
        <main className="bg-[#F5F7FA] min-h-screen text-slate-800 pb-10">
            {/* EDITORIAL HERO */}
            <section className="relative overflow-hidden bg-[#F4F7FB]">
                {/* Subtle background detail */}
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-0 right-0 w-[550px] h-[400px] bg-sky-100/50 blur-[110px] rounded-full" />
                    <div className="absolute bottom-0 left-0 w-[350px] h-[250px] bg-blue-100/40 blur-[100px] rounded-full" />
                </div>

                <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pt-6 md:pt-14">

                    {/* BREADCRUMB */}
                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="flex flex-wrap items-center gap-2 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.15em] text-slate-400"
                    >
                        <Link to="/" className="hover:text-sky-700 transition-colors">
                            Home
                        </Link>

                        <span className="text-slate-300">/</span>

                        <Link to="/articles" className="hover:text-sky-700 transition-colors">
                            Articles
                        </Link>

                        <span className="text-slate-300">/</span>

                        <span className="text-sky-700">
                            Knowledge Center
                        </span>
                    </motion.div>

                    {/* TITLE AREA */}
                    <div className="max-w-5xl pt-6 md:pt-16 pb-10">
                        <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <span className="inline-flex items-center gap-3 text-[10px] font-extrabold uppercase tracking-[0.2em] text-sky-700">
                                <span className="w-8 h-[2px] bg-sky-600" />
                                Security Plus Insights
                            </span>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 25 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.1 }}
                            className="text-3xl sm:text-4xl lg:text-[54px] font-extrabold leading-[1.16] tracking-tight text-[#0B1F4D] mt-2 "
                        >
                            {title}
                        </motion.h1>

                        {/* ARTICLE META */}
                        <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="flex flex-wrap items-center gap-x-7 gap-y-4 mt-8 text-xs text-slate-500"
                        >
                            <span className="flex items-center gap-2">
                                <CalendarDays size={15} className="text-sky-700" />
                                {formatDate(post.date)}
                            </span>

                            <span className="flex items-center gap-2">
                                <Clock3 size={15} className="text-sky-700" />
                                {readTime} min read
                            </span>

                            <span className="flex items-center gap-2">
                                <UserRound size={15} className="text-sky-700" />
                                {author}
                            </span>
                        </motion.div>
                    </div>
                </div>

                {/* FEATURED IMAGE */}


            </section>


            {/* ARTICLE CONTENT AREA */}
            <section className="relative max-w-7xl mx-auto px-5 sm:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_250px] gap-12 lg:gap-16">
                    {/* MAIN ARTICLE */}
                    <article className="min-w-0">
                        {featuredImage && (
                            <div
                                ref={heroRef}
                                className="relative mx-auto lg:px-4 pb-0"
                            >
                                <motion.div
                                    initial={{ opacity: 0, y: 25 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{
                                        duration: 0.8,
                                        delay: 0.2,
                                    }}
                                    className="relative group aspect-5/4 overflow-hidden rounded-2xl sm:rounded-3xl bg-slate-200 shadow-[0_20px_60px_rgba(15,35,65,0.12)]"
                                >
                                    <motion.img
                                        src={featuredImage}
                                        alt={imageAlt}
                                        className="absolute inset-0 object-cover group-hover:scale-105 transition-transform duration-500 w-full h-full"
                                        fetchPriority="high"
                                        decoding="async"
                                    />

                                    {/* Subtle image overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#071A3B]/30 via-transparent to-transparent pointer-events-none" />

                                    {/* FEATURED LABEL */}
                                    <div className="absolute bottom-6 left-6 sm:bottom-9 sm:left-9">
                                        <span className="inline-flex items-center gap-2 bg-white/95 backdrop-blur-md border border-white/50 text-[#0B1F4D] text-[10px] font-extrabold uppercase tracking-[0.16em] px-4 py-2.5 rounded-full shadow-lg">
                                            <span className="w-1.5 h-1.5 rounded-full bg-sky-600" />
                                            Featured Article
                                        </span>
                                    </div>
                                </motion.div>
                            </div>
                        )}


                        {/* ARTICLE INTRO */}
                        <motion.div
                            initial={{ opacity: 0, y: 25 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.65 }}
                            className="pb-4 lg:pb-8 mt-10 lg:mt-20 border-b border-slate-200"
                        >
                            <div className="flex items-center gap-3">
                                <span className="w-10 h-[2px] bg-sky-500" />
                                <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-sky-600">
                                    Inside This Article
                                </span>
                            </div>

                            {/* <p className="text-lg sm:text-xl leading-relaxed text-[#0B1F4D] font-medium mt-5">
                                {stripHTML(post.excerpt?.rendered || "") ||
                                    "Explore expert insights, practical information and the latest developments in security and technology."}
                            </p> */}
                        </motion.div>

                        {/* WORDPRESS CONTENT */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.05 }}
                            transition={{ duration: 0.7 }}
                            className="
                                article-content
                                text-[15px] sm:text-[16px]
                                leading-[1.95]
                                text-slate-600
                                [&_h2]:text-2xl
                                [&_h2]:sm:text-3xl
                                [&_h2]:font-extrabold
                                [&_h2]:tracking-tight
                                [&_h2]:text-[#0B1F4D]
                                [&_h2]:mt-6
                                [&_h2]:mb-6

                                [&_h3]:text-xl
                                [&_h3]:font-bold
                                [&_h3]:text-[#0B1F4D]
                                [&_h3]:mt-4
                                lg:[&_h3]:mt-10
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
                                [&_hr]:border-slate-200
                            "
                            dangerouslySetInnerHTML={{
                                __html: content,
                            }}
                        />

                        {/* ARTICLE FOOTER */}
                        <motion.div
                            initial={{ opacity: 0, y: 25 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="mt-16 pt-8 border-t border-slate-200"
                        >
                            <div className="bg-[#0B1F4D] rounded-2xl p-7 sm:p-10 relative overflow-hidden">

                                <div className="absolute -right-10 -top-16 w-64 h-64 rounded-full border-[35px] border-white/[0.04]" />

                                <div className="relative z-10">
                                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-sky-300">
                                        Security Plus Electronics
                                    </span>

                                    <h3 className="text-xl sm:text-2xl font-extrabold text-white mt-3">
                                        Stay informed. Stay protected.
                                    </h3>

                                    <p className="text-sm text-slate-300 leading-relaxed mt-3 max-w-xl">
                                        Explore more insights about CCTV,
                                        surveillance, networking and modern
                                        security technology.
                                    </p>

                                    <Link
                                        to="/articles"
                                        className="inline-flex items-center gap-2 mt-7 bg-white text-[#0B1F4D] hover:bg-sky-100 px-5 py-3 rounded-lg text-xs font-extrabold uppercase tracking-wider transition-colors"
                                    >
                                        Explore More Articles
                                        <ArrowLeft
                                            size={15}
                                            className="rotate-180"
                                        />
                                    </Link>
                                </div>
                            </div>
                        </motion.div>

                    </article>

                    {/* STICKY SIDEBAR */}
                    <aside className="hidden lg:block">
                        <div className="sticky top-28 space-y-6">
                            {/* SHARE CARD */}
                            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">

                                <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-slate-400">
                                    Article Tools
                                </span>

                                <h3 className="text-lg font-extrabold text-[#0B1F4D] mt-2">
                                    Enjoyed reading?
                                </h3>

                                <p className="text-xs leading-relaxed text-slate-500 mt-2">
                                    Share this article with your network.
                                </p>

                                <button
                                    type="button"
                                    onClick={handleShare}
                                    className="w-full mt-5 flex items-center justify-center gap-2 bg-[#0B1F4D] hover:bg-sky-700 text-white py-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors"
                                >
                                    {copied ? (
                                        <Check size={15} />
                                    ) : (
                                        <Share2 size={15} />
                                    )}

                                    {copied ? "Link Copied" : "Share Article"}
                                </button>
                            </div>

                            {/* ARTICLE INFO */}
                            <div className="bg-white border border-slate-200 rounded-2xl p-6">

                                <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-slate-400">
                                    Reading Details
                                </span>

                                <div className="mt-5 space-y-5">

                                    <div className="flex items-center gap-3">
                                        <div className="w-9 h-9 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center">
                                            <Clock3 size={17} />
                                        </div>

                                        <div>
                                            <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">
                                                Reading time
                                            </p>
                                            <p className="text-sm font-bold text-[#0B1F4D] mt-1">
                                                {readTime} minutes
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <div className="w-9 h-9 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center">
                                            <CalendarDays size={17} />
                                        </div>

                                        <div>
                                            <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">
                                                Published
                                            </p>
                                            <p className="text-sm font-bold text-[#0B1F4D] mt-1">
                                                {formatDate(post.date)}
                                            </p>
                                        </div>
                                    </div>

                                </div>
                            </div>

                        </div>
                    </aside>

                </div>
            </section>

            {/* MOBILE SHARE BUTTON */}
            <div className="lg:hidden fixed bottom-5 right-5 z-40">
                <button
                    type="button"
                    onClick={handleShare}
                    aria-label="Share article"
                    className="w-12 h-12 rounded-full bg-[#0B1F4D] hover:bg-sky-700 text-white shadow-xl flex items-center justify-center transition-colors"
                >
                    {copied ? <Check size={19} /> : <Share2 size={19} />}
                </button>
            </div>

            {/* SCROLL TO TOP */}
            <button
                type="button"
                onClick={handleScrollTop}
                aria-label="Scroll to top"
                className="fixed bottom-5 left-5 z-40 w-11 h-11 rounded-full bg-white border border-slate-200 text-[#0B1F4D] shadow-lg hover:bg-slate-100 flex items-center justify-center transition-colors"
            >
                <ArrowUp size={18} />
            </button>

        </main>
    );
}
