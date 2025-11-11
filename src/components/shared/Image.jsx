import PropTypes from 'prop-types';

export default function Image(props) {
  const {
    src,
    alt,
    height,
    width,
    loading = 'lazy',
    className = '',
    decoding = 'async',
  } = props;

  // 'auto' || 'sync' || 'async'
  // 'lazy' || 'eager'

  return (
    <img
      src={src}
      alt={alt}
      decoding={decoding}
      fetchpriority={'auto'}
      width={width}
      height={height}
      loading={loading}
      // crossOrigin={'cors'}
      className={className}
    />
  );
}

Image.propTypes = {
  src: PropTypes.string.isRequired,
  alt: PropTypes.string.isRequired,
  height: PropTypes.number.isRequired,
  width: PropTypes.number.isRequired,
  loading: PropTypes.string,
  className: PropTypes.string,
  decoding: PropTypes.string,
};
