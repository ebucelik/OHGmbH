"use client";

import { FormType } from "../../model/formType";
import FormComponent from "../formComponent";
import FormInput, { InputType } from "../formInput";

export default function ViennaWorldCupComponent() {
    const required = true

    return <div>
        <FormComponent order="Vienna World Cup Kooperation" children={
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-10">
                <div>
                    <FormInput
                        id={FormType.firstname}
                        type={InputType.text}
                        required={required}
                        title={FormType.firstname}
                        placeholder="zB.: Max"
                    />
                </div>
                <div>
                    <FormInput
                        id={FormType.lastname}
                        type={InputType.text}
                        required={required}
                        title={FormType.lastname}
                        placeholder="zB.: Mustermann"
                    />
                </div>
                <div>
                    <FormInput
                        id={FormType.phoneNumber}
                        type={InputType.tel}
                        required={required}
                        title={FormType.phoneNumber}
                        placeholder="zB.: +43 660 1111100"
                    />
                </div>
                <div>
                    <FormInput
                        id={FormType.insuranceType}
                        type={InputType.checkbox}
                        title="Welche Variante interessiert Sie?"
                        listValues={[
                            "Versicherung",
                            "Investment",
                            "Finanzierung",
                            "Strom und Gas"
                        ]}
                    />
                </div>
            </div>
        } />
    </div>
}
