import Image from "next/image";
import { defaultPadding } from "../../shared/style";
import ViennaWorldCupComponent from "../../components/viennaWorldCup/viennaWorldCupComponent";

export default function ViennaWorldCup() {
    return <div className={defaultPadding}>
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 py-10 text-center sm:py-20">
            <Image
                src="/viennaworldcup.webp"
                alt="Vienna World Cup Logo"
                width={180}
                height={135}
            />
            <h1 className="text-2xl sm:text-4xl">
                Vienna World Cup <span className="text-appPrimary">Kooperation</span>
            </h1>
            <p className="text-base text-neutral-600 sm:text-lg">
                Gemeinsam stark: Hinterlassen Sie uns Ihren Namen und Ihre Telefonnummer
                und wir melden uns zeitnah bei Ihnen.
            </p>
            <div className="w-full text-left">
                <ViennaWorldCupComponent />
            </div>
        </div>
    </div>
}