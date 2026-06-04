import ServiceCard from "./ServiceCard";

import airImg from "../assets/air.jpg";
import seaImg from "../assets/sea.jpg";
import Truck from "../assets/road.webp";
import projectCargo from "../assets/project_cargo.webp";
import customeBooking from "../assets/custom_booking.webp";
import warehouse from "../assets/wearhouse.avif";

const ServicesSection = () => {
  return (
    <div className="relative bg-white h-auto lg:h-[600vh]">

      <div className="sticky top-0">
        
        <ServiceCard
          title="Air Freight"
          image={airImg}
          zIndex="z-10"
          description="We are India's leading air freight forwarder, offering complete import and export logistics. Our volume advantage ensures competitive pricing and guaranteed space.
          Our expert route planners optimize transit, carrier selection, and cargo handling. We reduce costs and transit time with on-demand pickup, drop-off, and warehousing."
        />

        <ServiceCard
          title="Sea Freight"
          image={seaImg}
          zIndex="z-20"
          description="We offer global sea freight services via top shipping lines. Our team understands your products, transit needs, and budget.With decades of experience, we plan, monitor, and manage shipments, ensuring compliance.We provide flexible FCL scheduling and cost-efficient LCL options. On-demand pickup, drop-off, and warehousing help cut costs and transit time."
        />

        <ServiceCard
          title="Multi Modal Transport"
          image={Truck}
          zIndex="z-30"
          description="Every shipment is unique, so we offer multiple affordable transport options.
          Along with air and sea freight, we provide multimodal transport via our global network.
          Our tailored solutions enable real-time cargo tracking. We streamline your supply chain as your single point of contact."
        />

        <ServiceCard
          title="Project Cargo"
          image={projectCargo}
          zIndex="z-40"
          description="We understand the precise needs of customers and shipping lines, ensuring cargo is stuffed, lashed, and choked to specifications.We handle logistics, clearance, and oversized or breakbulk cargo with expertise.We transport over-dimensional cargo using open tops, flat racks, and flatbeds."
        />

        <ServiceCard
          title="Custome Booking"
          image={customeBooking}
          zIndex="z-50"
          description="Our licensed customs agents know domestic and international regulations.With 30+ years of experience, we have strong ties with authorities and handle all clearance challenges.We ensure smooth, timely, and transparent cargo clearance. Our experts get your documentation right the first time."
        />

        <ServiceCard
          title="Transit Warehouse and Fleet"
          image={warehouse}
          zIndex="z-[60]"
          description="Our transit warehouse is near the International Air Cargo Complex and Ocean Ports.We offer storage for all cargo types, including temperature-controlled (15–25°C, 2–8°C), DGR, and general cargo zones.We provide specialized packaging, palletizing, and shrink wrapping.Our reefer and general trucks ensure smooth nationwide transportation."
        />
      </div>

    </div>
  );
};

export default ServicesSection;