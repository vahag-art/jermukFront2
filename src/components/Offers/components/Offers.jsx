import Link from "next/link";
import { usePathname } from "next/navigation";
import translations from "@/data/translations";

function Offers({ offers }) {
  const pathname = usePathname();
const supportedLocales = ["en", "ru"];
const firstSegment = pathname.split("/")[1];
const currentLocale = supportedLocales.includes(firstSegment) ? firstSegment : "hy";

  return (
    <div className="post-wrapper">
      <div className="lower-page lower-page-post">
        <div className="container">

       <div style={{opacity: 0}} className="row">
          <div  className="col-lg-12">
            <div className="divider-l" />
             {/*<div className="the-line" />
            <div className="divider-l" />*/}
          </div>
</div>

        <div className="section-lines">
          <div className="vertical-line-container">
            <span className="base-line" />
            <span className="moving-line" />
          </div>
          <div className="vertical-line-container center">
            <span className="base-line" />
            <span className="moving-line" />
          </div>
          <div className="vertical-line-container">
            <span className="base-line" />
            <span className="moving-line" />
          </div>
        </div>

        
          <div className="extra-margin-container extra-margin-container-post">
            {offers.map((item) => (
              <div key={item._id} className="row">
                <div className="col-lg-12"> 

                  <div className="text">
                    <div className="blog-tag fs-5" >
                      {new Date(item.startDate).toLocaleDateString()} - {new Date(item.endDate).toLocaleDateString()} 
                    </div>
                    <div className="divider-m" />
                    <h2 style={{fontWeight: 700, fontSize: `3.5em`}}>{item.title[currentLocale]}</h2>
                    <div className="divider-l" />
                  </div>

                  {/* <p className="text" dangerouslySetInnerHTML={{ __html: item.description[currentLocale].slice(0, 300) + "..." }} /> */}

                  <div className="box-img">
                    <div className="img-fullwidth-all">
                      <img alt={item.title[currentLocale]} src={item.mainImg} />
                    </div> 
                  </div>

                  <div className="divider-l" />
<div className="col-md-12" ><div className="text text2" dangerouslySetInnerHTML={{ __html: item.description[currentLocale].replace('[gallery]', '') }} /></div>
	{/*<div className="more-wraper-center">
                    <Link href={`${currentLocale === "hy" ? "" : `/${currentLocale}`}/offers/${item.alias}`}>
                      <div className="more-button-bg-center more-button-bg-center-dark more-button-bg-center-dark-close more-button-circle" />
                      <div className="more-button-txt-center more-button-txt-center-close">
                        <span>{translations[currentLocale].readMore}</span>
                      </div>
                    </Link>
			</div>*/}

                  <div className="divider-l" />
                  <div className="the-line" /> 
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Offers;