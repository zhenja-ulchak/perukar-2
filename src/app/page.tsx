import Hero from './sections/Hero'
import Benefits from './sections/Benefits'
import Pricing from './sections/Pricing'
import FAQ from './sections/FAQ'
import CTA from './sections/CTA'
import PortfolioGallery from './sections/PortfolioGallery'
import FeedbackSection from './sections/FeedbackSection'
// Benefits block
import ContentCutIcon from '@mui/icons-material/ContentCut'
import SpaIcon from '@mui/icons-material/Spa'
import EmojiPeopleIcon from '@mui/icons-material/EmojiPeople'
import FaceRetouchingNaturalIcon from '@mui/icons-material/FaceRetouchingNatural'
import SupportAgentIcon from '@mui/icons-material/SupportAgent'
import LocalFloristIcon from '@mui/icons-material/LocalFlorist'
// Benefits block
//--------------------------------------------------







// Benefits block
const benefits = [
  { icon: <ContentCutIcon sx={{ fontSize: 60, color: '#d32f2f' }} />, title: 'Стрижки', description: 'Модні та класичні стрижки для будь-якого стилю.' },
  { icon: <SpaIcon sx={{ fontSize: 60, color: '#d32f2f' }} />, title: 'Догляд за волоссям', description: 'Живлення та відновлення волосся професійними засобами.' },
  { icon: <EmojiPeopleIcon sx={{ fontSize: 60, color: '#d32f2f' }} />, title: 'Індивідуальний підхід', description: 'Професіонали підберуть ідеальний стиль саме для вас.' },
]

const benefits2 = [
  { icon: <FaceRetouchingNaturalIcon sx={{ fontSize: 80, color: '#d32f2f' }} />, title: 'Фарбування', description: 'Яскраві та натуральні кольори для будь-якого типу волосся.' },
  { icon: <SupportAgentIcon sx={{ fontSize: 80, color: '#d32f2f' }} />, title: 'Консультації', description: 'Допомога у виборі стрижки та догляду за волоссям.' },
  { icon: <LocalFloristIcon sx={{ fontSize: 80, color: '#d32f2f' }} />, title: 'Стиль & краса', description: 'Завжди свіжі ідеї для вашого образу.' },
]


// Benefits block
//--------------------------------------------------
// Hero block

const heroContent = {
  title: 'Професійні стрижки та укладки',
  description:
    'Наші майстри підберуть ідеальний стиль саме для вас. Класичні та модні стрижки, фарбування та догляд за волоссям з використанням професійних засобів.',
  backgroundImage: 'first.jpg',
  image: {
    src: '/5.jpg',
    alt: 'Haircut right',
  },
}


// Hero block
//--------------------------------------------------
// CTA block
const ctaContent = {
  title: 'Контакти',
  salonName: 'SalonBeauty',
  address: 'вул. Шевченка, 12, Київ',
  phone: {
    label: '+38 099 123 45 67',
    href: 'tel:+380991234567',
  },
  email: 'info@salonbeauty.ua',
  mapUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2539.123456789!2d30.5234!3d50.4501!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40d4ce123456789%3A0x123456789abcdef!2sShevchenka%2012%2C%20Kyiv%2C%20Ukraine!5e0!3m2!1sen!2sua!4v1671234567890!5m2!1sen!2sua',
}
// CTA block
//--------------------------------------------------


// PortfolioGallery block

// Дані для портфоліо

const portfolioContent = {
  title: 'Портфоліо',
  sections: [
    {
      columns: { xs: 1, sm: 2, md: 4 },
      images: [
        { src: '/2.jpg', height: 500 },
        { src: '/5.jpg', height: 500 },
        { src: '/4.jpg', height: 500 },
        { src: '/7.jpg', height: 500 },
      ],
    },
    {
      columns: { xs: 1, sm: 2, md: 2 },
      images: [
        { src: '/9.jpg', height: 500 },
        { src: '/11.jpg', height: 500 },
      ],
    },
    {
      columns: { xs: 1, sm: 2, md: 3 },
      images: [
        { src: '/5.jpg', height: 500 },
        { src: '/7.jpg', height: 500 },
        { src: '/11.jpg', height: 500 },
        { src: '/4.jpg', height: 500 },
        { src: '/8.jpg', height: 500 },
        { src: '/9.jpg', height: 500 },
      ],
    },
    {
      columns: { xs: 1, sm: 2, md: 4 },
      images: [
        { src: '/5.jpg', height: 500 },
        { src: '/7.jpg', height: 500 },
        { src: '/8.jpg', height: 500 },
        { src: '/9.jpg', height: 500 },
      ],
    },
  ],
}
// PortfolioGallery block
//--------------------------------------------------
// Pricing block
const pricingContent = {
  backgroundImage: 'url(1.jpg)',
  options: [
    {
      title: 'Стрижка чоловіча',
      price: '$20',
      description: 'Класична та модна стрижка.',
    },
    {
      title: 'Стрижка жіноча',
      price: '$35',
      description: 'Індивідуальний підхід до стилю.',
    },
    {
      title: 'Дитяча стрижка',
      price: '$15',
      description: 'Весела та безпечна стрижка для дітей.',
    },
    {
      title: 'Фарбування волосся',
      price: '$50',
      description: 'Яскраві та натуральні кольори.',
    },
    {
      title: 'Мелірування',
      price: '$40',
      description: 'Підкресліть природний колір волосся.',
    },
    {
      title: 'Стрижка + укладка',
      price: '$45',
      description: 'Повний догляд і стильна укладка.',
    },
  ],
}

// Pricing block
//--------------------------------------------------
// FAQ block

const faqContent = {
  title: 'Питання та відповіді',
  items: [
    {
      question: 'Скільки часу займає чоловіча стрижка?',
      answer: 'Приблизно 20–30 хвилин, залежно від складності стилю.',
    },
    {
      question: 'Скільки часу займає жіноча стрижка?',
      answer: 'Зазвичай 40–60 хвилин, враховуючи консультацію та укладку.',
    },
    {
      question: 'Чи потрібна попередня запис?',
      answer: 'Рекомендуємо записатися заздалегідь, особливо у вихідні дні.',
    },
    {
      question: 'Чи можна зробити дитячу стрижку?',
      answer: 'Так, ми працюємо з дітьми будь-якого віку у дружній атмосфері.',
    },
    {
      question: 'Чи можна поєднати стрижку з фарбуванням?',
      answer: 'Так, ми пропонуємо комбіновані послуги: стрижка + фарбування.',
    },
    {
      question: 'Чи використовуються професійні засоби для волосся?',
      answer: 'Так, ми використовуємо тільки сертифіковані та безпечні засоби.',
    },
    {
      question: 'Чи можна зробити стрижку без укладки?',
      answer: 'Звичайно, можна замовити лише стрижку без додаткової укладки.',
    },
    {
      question: 'Які стилі стрижок ви пропонуєте?',
      answer: 'Ми робимо класичні, модні та індивідуальні стрижки під ваш образ.',
    },
    {
      question: 'Чи можна отримати консультацію щодо догляду за волоссям?',
      answer: 'Так, наші майстри дадуть рекомендації по догляду та засобам.',
    },
    {
      question: 'Чи потрібен спеціальний догляд після фарбування?',
      answer: 'Так, ми рекомендуємо спеціальні маски та засоби для збереження кольору.',
    },
  ],
}


// FAQ block


export default function Page() {
  return (
    <>
      <Hero content={heroContent}/>
      <Benefits benefits={benefits} benefits2={benefits2} />
      <PortfolioGallery content={portfolioContent}/>
      <Pricing  content={pricingContent}/>
      <FAQ content={faqContent}/>
      <FeedbackSection/>
      <CTA content={ctaContent}/>
    </>
  )
}
