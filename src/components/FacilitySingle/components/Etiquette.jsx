"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import translations from "@/data/translations";

function Etiquette({ facility, locale }) {
  const pathname = usePathname(); 
const supportedLocales = ["en", "ru"];
const firstSegment = pathname.split("/")[1];
const currentLocale = supportedLocales.includes(firstSegment) ? firstSegment : "hy";
    return(
        <div id="etiquette" className="section-all bg-light">
          
  
  {/* container start */}
  <div className="container">
    {/* row start */}
    <div style={{opacity: 0}} className="row">
          <div  className="col-lg-12">
            <div className="divider-l" />
            <div className="the-line" />
            <div className="divider-l" />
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
    {/* row end */}
    {/* row start */}
    <div className="row">
      {/* col start */}
      <div className="col-lg-12">
        {/* section title start */}
        <h2 className="section-heading">
          <span>03 </span> {translations[currentLocale].readThe}
        </h2>
        {/* section title end */}
        {/* divider start */}
        <div className="divider-m" />
        {/* divider end */}
        {/* section title start */}
        <h2 className="hero-heading hero-heading-dark">{translations[currentLocale].etiquetteGuide}</h2>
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
  {/* container end */}
  {/* container start */}
  <div className="container inner-spacer">
    {/* row start */}
    <div className="row">
      {/* col start */}
      <div className="col-lg-12">
        {/* panel wrapper start */}
        <div className="panel-wrapper">
          <div
            className="panel-group"
            id="accordion"
            role="tablist"
            aria-multiselectable="true"
          >

            {
              
              facility?.etiquetteGuide.map((guide, index) => (
                 
              <div className="panel panel-default" key={index}>
                <div className="panel-heading" id={index} role="tab">
                  <h4 className="panel-title">
                    <a
                      role="button"
                      data-toggle="collapse"
                      data-parent="#accordion"
                      href={`#collapseOne${index}`}
                      aria-expanded="true"
                      aria-controls="collapseOne"
                    >
                      {/* section title start */}
                      <span className="panel-title">{guide?.title[currentLocale]}</span>
                      {/* section title end */}
                      <i className="pull-left ion ion-plus" />
                    </a>
                  </h4>
                </div>
                <div
                  className="panel-collapse collapse"
                  id={`collapseOne${index}`}
                  role="tabpanel"
                  aria-labelledby={index}
                >
                  {/* section txt start */}
                  <div className="panel-body">
                    <p>
                      {guide?.desc[currentLocale]}
                    </p>
                  </div>
                  {/* section txt end */}
                </div>
              </div> 
            
              ))
            }

          </div>
        </div>
        {/* panel wrapper end */}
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
  {/* container end */}
</div>

    )
}

export default Etiquette;