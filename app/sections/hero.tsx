import { Link } from "react-router";
import { MdArrowOutward } from "react-icons/md";

export default function Hero () {
  return (
    <section className="page-container mx-auto pt-[clamp(40px,8vh,110px)] ">
      <p className="uppercase mb-6 font-medium tracking-widest text-muted">
        01 / introduction
      </p>
      <div className="mb-10">
        <h1 className="text-[length:clamp(38px,min(7.2vw,14vh),136px)] font-black leading-[0.98]  tracking-[-0.055em]">
          Curious by nature.
          <span className="block text-accent mt-4">
            Engineer by choice.
          </span>
        </h1>
      </div>
      <p className="text-muted mb-6 text-[clamp(18px,1.2vw,22px)]">
        I'm Sefufim Alvarez. I build software, explore systems, and enjoy making complicated things simpler.
      </p>
      <p className="text-accent text-[clamp(12px,1.2vw,18px)]">
        <Link to="/#about">
          <span className="flex gap-2 items-center">
            Get to know me <MdArrowOutward />
          </span>
        </Link>
      </p>


    </section>

  );
}
