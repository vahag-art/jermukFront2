function VideoSection({src, text}){
    return(
        <div id="video-testimonials" className="section-all">
  {/* container start */}
  <div className="container-fluid">
    {/* row start */}
    <div className="row">
      {/* parallax wrapper start */}
      <div className="parallax parallax-all">
        {/* HTML5 video URL start */}
        <video autoPlay={true} muted={true} loop={true}>
          <source
             src={src}
            type="video/mp4"
          />
        </video>
        {/* HTML5 video URL end */}
        {/* parallax overlay start */}
        <div className="parallax-overlay-video-testimonials" />
        {/* parallax overlay end */}
        {/* parallax content start */}
        <div className="parallax-content">
          {/* line start */}
          <div className="the-line the-line-light" />
          {/* line end */}
          {/* divider start */}
          <div className="divider-l" />
          {/* divider end */}
          {/* testimonials start */}
          <div className="testimonial testimonial-2">
              <div className="inner">
                <div className="quote">
                  <blockquote style={{paddingLeft: "20px", textAlign: "left"}} className="quote-inner">
                   {text}
                  </blockquote>
                </div>
              </div>
            </div> 
          {/* testimonials end */}
          {/* divider start */}
          <div className="divider-l" />
          {/* divider end */} 
          {/* divider start */}
          <div className="divider-l" />
          {/* divider end */}
          {/* line start */}
          <div className="the-line the-line-light" />
          {/* line end */}
        </div>
        {/* parallax content end */}
      </div>
      {/* parallax wrapper end */}
    </div>
    {/* row end */}
  </div>
  {/* container end */}
</div>

    )
}

export default VideoSection;