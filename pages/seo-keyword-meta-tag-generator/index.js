import dynamic from "next/dynamic";
import React from "react";
import PageHead from "../Head";
import Context from "@/context/Context";
import SeoKeywordMetaTagGeneratorTool from "@/components/SeoKeywordMetaTagGeneratorTool/SeoKeywordMetaTagGeneratorTool";
import DashboardLayout from "@/components/dashboardNew/DashboardLayout";

const SeoKeywordMetaTagGeneratorPage = () => {
  return (
    <>
      <PageHead title="SEO Keyword & Meta Tag Generator" />

      <DashboardLayout title="SEO Keyword & Meta Tag Generator">
        {/* <main className="page-wrapper rbt-dashboard-page">
          <Context>
            <div className="rbt-panel-wrapper">
              <SeoKeywordMetaTagGeneratorTool />
            </div>
          </Context>
        </main> */}
        <main className="page-wrapper rbt-dashboard-page">
          <div className="rbt-panel-wrapper">
            <Context>
              <div className="rbt-main-content">
                <div className="rbt-daynamic-page-content">
                  <div className="rbt-dashboard-content">
                    <div className="content-page">
                      <SeoKeywordMetaTagGeneratorTool />
                    </div>
                  </div>
                </div>
              </div>

              {/* <BackToTop /> */}
            </Context>
          </div>
        </main>

      </DashboardLayout>
    </>
  );
};

export default dynamic(() => Promise.resolve(SeoKeywordMetaTagGeneratorPage), { ssr: false });
