"use client";

import { useSearchParams } from "next/navigation";
import { FormType } from "../../model/formType";
import FormComponent from "../formComponent";
import FormInput, { InputType } from "../formInput";

export default function ContactComponent() {
    const required = true
    const searchParams = useSearchParams()
    const noteFromQuery = searchParams.get("note") ?? undefined

    return <div>
        <FormComponent children={
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-10">
                <div>
                    <FormInput
                        id={FormType.salutation}
                        type={InputType.list}
                        required={required}
                        title={FormType.salutation}
                        listValues={[
                            "Herr",
                            "Frau",
                            "Firma"
                        ]}
                    />
                </div>
                <div>
                    <FormInput
                        id={FormType.academicTitlePre}
                        type={InputType.text}
                        title={FormType.academicTitlePre}
                        placeholder="zB.: Ing."
                    />
                </div>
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
                        id={FormType.academicTitlePost}
                        type={InputType.text}
                        title={FormType.academicTitlePost}
                        placeholder="zB.: BSc"
                    />
                </div>
                <div>
                    <FormInput
                        id={FormType.postalCode}
                        type={InputType.number}
                        required={required}
                        title={FormType.postalCode}
                        placeholder="zB.: 1020"
                    />
                </div>
                <div>
                    <FormInput
                        id={FormType.city}
                        type={InputType.text}
                        required={required}
                        title={FormType.city}
                        placeholder="zB.: Wien"
                    />
                </div>
                <div>
                    <FormInput
                        id={FormType.email}
                        type={InputType.email}
                        required={required}
                        title={FormType.email}
                        placeholder="zB.: maxmustermann@hotmail.com"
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
                        id={FormType.note}
                        type={InputType.text}
                        title={FormType.note}
                        placeholder="zB.: Brauche Versicherung"
                        value={noteFromQuery}
                    />
                </div>
            </div>
        } />
    </div>
}