import React from 'react'
import Personalinfo from './Personalinfo'
import Experience from './Experience'
import Contacts from './Contacts'
const UserCv = () => {
    const experienceData = [
        "HTML, CSS və JavaScript ilə veb layihələr hazırlanmışdır",
        "Responsiv və mobil uyğun interfeyslər qurulmuşdur",
        "Flexbox və CSS Grid ilə layout hazırlanmışdır",
        "Form, button və navigation kimi interaktiv elementlər yaradılmışdır",
        "Git və GitHub ilə versiya nəzarəti aparılmışdır"
    ];
    return (
        <div>
            <Personalinfo name="Sevər" surname="Abdullayeva" birthYear="13.10.2000" city="Bakı, Azərbaycan" />
            <Contacts number="+994 50 408-21-50" mail="severabdullayeva128@gmail.com"/>
            <Experience role="Frontend Developer" projects="Şəxsi Layihələr" details={experienceData} />

        </div>
    )
}

export default UserCv