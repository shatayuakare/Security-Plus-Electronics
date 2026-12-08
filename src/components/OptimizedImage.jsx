const OptimizedImage = ({ src, alt, width, height, className }) => {
    // Encode the external URL and pass width + WebP format parameters
    // wsrv.nl/?url=wsrv.nl/lichtenstein.jpg&w=300&h=300
    // <img src="//wsrv.nl/?url=wsrv.nl/lichtenstein.jpg&w=300&h=300">
    const optimizedUrl = src
        ? `https://wsrv.nl/?url=${encodeURIComponent(src)}&w=${width || 800}&output=webp`
        : '';

    return (
        <img
            src={optimizedUrl}
            alt={alt || ''}
            width={width}
            height={height}
            className={className}
            loading="lazy"
            decoding="async"
        />
    );
};

export default OptimizedImage;