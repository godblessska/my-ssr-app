import Header from "./components/Header_Components/Header";
import Hero from "./components/HeroSection/Hero";
import Products from "./components/Products/Products";

export const metadata = {
  title: 'Название вашего сайта',
  description: 'Описание из Figma',
}

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>
        <Header />
        <main>{children}</main>
        <Hero />
        <Products />
      </body>
    </html>
  )
}