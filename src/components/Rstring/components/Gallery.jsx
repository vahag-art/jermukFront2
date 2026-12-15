const galleryImgs = [
  {src: "/img/gallery/1.jpeg"},
  {src: "/img/gallery/2.jpeg"},
  {src: "/img/gallery/3.jpeg"},
  {src: "/img/gallery/4.jpeg"},
  {src: "/img/gallery/5.jpeg"},
  {src: "/img/gallery/6.jpeg"},
]


function Gallery() {
  return (
    <>
  {/* gallery start */}
  <div id="gallery" className="section-all bg-dark">
    {/* container start */}
    <div className="container">
      <div className="extra-margin-container">
        {/* row start */}
        <div className="row">
          {/* col start */}
          <div className="col-lg-12">
            {/* divider start */}
            <div className="divider-l" />
            {/* divider end */}
            {/* line start */}
            <div className="the-line" />
            {/* line end */}
            {/* divider start */}
            <div className="divider-l" />
            {/* divider end */}
          </div>
          {/* col end */}
        </div>
        {/* row end */}
        {/* row start */}
        <div className="row">
          {/* col start */}
          <div className="col-lg-12">
            {/* section title start */}
            <h2 className="section-heading">
              <span>04 </span> Check out the
            </h2>
            {/* section title end */}
            {/* divider start */}
            <div className="divider-m" />
            {/* divider end */}
            {/* section title start */}
            <h2 className="hero-heading hero-heading-dark">Photo Gallery</h2>
            {/* section title end */}
          </div>
          {/* col end */}
        </div>
        {/* row end */}
        {/* row start */}
        <div className="row">
          {/* col start */}
          <div className="col-lg-12">
            {/* divider start */}
            <div className="divider-l" />
            {/* divider end */}
            {/* line start */}
            <div className="the-line" />
            {/* line end */}
            {/* divider start */}
            <div className="divider-l" />
            {/* divider end */}
          </div>
          {/* col end */}
        </div>
        {/* row end */}
      </div>
    </div>
    {/* container end */}
  </div>
  {/* gallery end */}
  {/* gallery IMG start */}
  <div id="gallery-img" className="bg-light">
    {/* divider start */}
    <div className="divider-m-2" />
    {/* divider end */}
    {/* container start */}
    <div className="container-fluid">
      {/* row start */}
      <div className="row">
        {/* photoSwipe start */}
        <div className="legendary-gallery">

            {
              galleryImgs.map(( img, index )=>{
                  return(
                    
                    <figure className="col-sm-12 col-md-4 hover-effect-img move-down" key={index} >
                      <a data-size="1280x913" href={img.src}>
                        <img
                          alt="Image description"
                          className="img-responsive"
                          src={img.src}
                        />
                      </a>
                      <figcaption>
                        <span className="img-caption">Item description 1</span>
                        <div className="hover-effect" />
                        <div className="hover-icons">
                          <a className="ion-plus" href="#" />
                        </div>
                      </figcaption>
                    </figure>


                  )
              })
            }
          




        </div>
        {/* photoSwipe end */}
      </div>
      {/* row end */}
    </div>
    {/* container end */}
  </div>
  {/* gallery IMG end */}
</>

    
  );
}

export default Gallery;