function TrailerModal({ url, close }) {
  // We add autoplay and ensure it is an embed link
  const embedUrl = url.replace("watch?v=", "embed/");

  return (
    <div className="modal-overlay" onClick={close}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={close}>✖</button>
        <iframe
          width="100%"
          height="100%"
          src={`${embedUrl}?autoplay=1&mute=0`}
          title="Trailer Player"
          frameBorder="0"
          allow="autoplay; encrypted-media"
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
}

export default TrailerModal;