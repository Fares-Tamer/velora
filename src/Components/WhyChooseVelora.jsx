import {
    Truck,
    ShieldCheck,
    RotateCcw,
    Award,
} from "lucide-react";

export default function WhyChooseVelora() {
    const features = [
        {
            id: 1,
            icon: Truck,
            title: "Free Shipping",
            description:
                "Enjoy free shipping on all orders over $100 with fast and reliable delivery.",
        },
        {
            id: 2,
            icon: ShieldCheck,
            title: "Secure Payment",
            description:
                "Your payments are encrypted and protected with industry-standard security.",
        },
        {
            id: 3,
            icon: RotateCcw,
            title: "Easy Returns",
            description:
                "Changed your mind? Return any product within 30 days with no hassle.",
        },
        {
            id: 4,
            icon: Award,
            title: "Premium Quality",
            description:
                "Every product is carefully selected to ensure the highest quality standards.",
        },
    ];

    return (
        <section className="py-24 px-6">
            <div className="max-w-7xl mx-auto">

                

                <div className="flex justify-center">
                    <span className="px-5 py-2 rounded-full
          bg-emerald-500/10
          text-emerald-500
          border border-emerald-500/20
          text-sm
          font-semibold">
                        WHY CHOOSE US
                    </span>
                </div>

               

                <h2 className="mt-6 text-center text-4xl md:text-6xl font-bold
        text-zinc-900 dark:text-white">

                    Why Choose{" "}

                    <span className="text-emerald-500">
                        Velora
                    </span>

                </h2>

                <p className="mt-5 max-w-2xl mx-auto text-center
        text-zinc-600 dark:text-zinc-400
        leading-8">

                    We are committed to providing a premium shopping experience
                    with trusted products, secure payments, and exceptional
                    customer service.

                </p>

                

                <div className="grid
        grid-cols-1
        sm:grid-cols-2
        xl:grid-cols-4
        gap-8
        mt-16">

                    {features.map((feature) => {
                        const Icon = feature.icon;

                        return (
                            <div
                                key={feature.id}
                                className="group
                rounded-3xl
                border
                border-zinc-200
                dark:border-zinc-800
                bg-white
                dark:bg-[#0b1120]
                backdrop-blur-xl
                p-8
                shadow-sm
                hover:shadow-2xl
                hover:-translate-y-2
                hover:border-emerald-500/30
                transition-all
                duration-300"
                            >

                                <div
                                    className="w-20 h-20
                  rounded-full
                  bg-emerald-500/10
                  flex
                  items-center
                  justify-center
                  mx-auto
                  group-hover:bg-emerald-500
                  transition-all
                  duration-300"
                                >

                                    <Icon
                                        size={38}
                                        className="text-emerald-500
                    group-hover:text-white
                    transition-colors"
                                    />

                                </div>

                                <h3
                                    className="mt-8
                  text-2xl
                  font-bold
                  text-center
                  text-zinc-900
                  dark:text-white"
                                >
                                    {feature.title}
                                </h3>

                                <p
                                    className="mt-4
                  text-center
                  leading-7
                  text-zinc-600
                  dark:text-zinc-400"
                                >
                                    {feature.description}
                                </p>

                                <div
                                    className="w-14
                  h-1
                  rounded-full
                  bg-emerald-500
                  mx-auto
                  mt-8
                  group-hover:w-24
                  transition-all
                  duration-300"
                                />

                            </div>
                        );
                    })}
                </div>

            </div>
        </section>
    );
}