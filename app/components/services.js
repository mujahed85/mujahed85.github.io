export default function Services() {
  return (
    <>
      <section id="services" className="services">
        <div className="container">
          <div className="section-title">
            <h2 className=" ">Services</h2>
            <p className="just-align">
              &quot;With over two decades of experience in data platform
              architecture, professional training, and expertise across AI,
              Generative AI (GenAI), Agentic AI, DevOps, CloudOps, and SysOps,
              I bring a wealth of knowledge to help organizations innovate and
              accelerate their digital transformation. My services include
              designing intelligent AI-driven solutions, developing GenAI and
              Agentic AI applications, building AI-powered automation and
              intelligent agents, and delivering advanced training programs. I
              also specialize in cloud architecture, DevOps practices, and
              scalable, reliable infrastructure to support next-generation AI
              solutions. Through collaboration, innovation, and strategic,
              data-driven decision-making, I help businesses unlock the
              potential of AI, optimize operations, and drive meaningful
              business outcomes. Let&apos;s embark on a journey to transform
              your ideas into intelligent solutions and build a future powered
              by AI, automation, and cloud technologies.&quot;
            </p>
          </div>
          <div className="row">
            {/* Card 1 */}
            <div className="col-lg-3 col-md-6 mb-4">
              <div className="card h-100 shadow-sm p-3 d-flex flex-column align-items-center text-center">
                <img
                  src="assets/img/onsite.png"
                  className="card-img-top"
                  alt="On Site (Offline)"
                />
                <div className="card-body d-flex flex-column">
                  <h4 className="card-title mt-auto">On Site (Offline)</h4>
                </div>
              </div>
            </div>
            {/* Card 2 */}
            <div className="col-lg-3 col-md-6 mb-4">
              <div className="card h-100 shadow-sm p-3 d-flex flex-column align-items-center text-center">
                <img
                  src="assets/img/online.png"
                  className="card-img-top"
                  alt="Online (VILT)"
                />
                <div className="card-body d-flex flex-column">
                  <h4 className="card-title mt-auto">Online (VILT)</h4>
                </div>
              </div>
            </div>
            {/* Card 3 */}
            <div className="col-lg-3 col-md-6 mb-4">
              <div className="card h-100 shadow-sm p-3 d-flex flex-column align-items-center text-center">
                <img
                  src="assets/img/recording-camera-icon-or-video-vector-45246520.jpg"
                  className="card-img-top"
                  alt="Recording"
                />
                <div className="card-body d-flex flex-column">
                  <h4 className="card-title mt-auto">Recording</h4>
                </div>
              </div>
            </div>
            {/* Card 4 */}
            <div className="col-lg-3 col-md-6 mb-4">
              <div className="card h-100 shadow-sm p-3 d-flex flex-column align-items-center text-center">
                <img
                  src="assets/img/consultin.png"
                  className="card-img-top"
                  alt="Consulting"
                />
                <div className="card-body d-flex flex-column">
                  <h4 className="card-title mt-auto">Consulting</h4>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* End Services Section */}
    </>
  );
}
