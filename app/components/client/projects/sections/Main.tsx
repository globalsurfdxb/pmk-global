import SectionTitle from "../../common/SectionTitle";

const Main = () => {
  return ( 
    <section className="pt-120 pb-80">
      <div className="container">
        <div className="grid md:grid-cols-[1fr_1.2fr] 3xl:grid-cols-[1049px_auto] gap-30">
          <SectionTitle title="Your projects, our people, delivered across the UAE." className="section-title " />
          <div>
            <p className="cmn-tracking">We have delivered a diverse portfolio of high-impact projects across the UAE, spanning luxury villas, mission-critical facilities, industrial developments, large-scale civil works and premium fit-out packages. Our work with leading developers, global consultants and Tier 1 contractors shows our ability to deliver complex scopes on landmark projects consistently, with technical excellence and disciplined delivery.</p>
          </div>
        </div>
      </div>
    </section>
   );
}
 
export default Main;