import { icons } from "./components/icons.js";
import { createPortfolioMarkup } from "./components/portfolioMarkup.js";
import { portfolio } from "./constants/portfolio.js";
import { bindNavigation } from "./interactions/navigation.js";
import { createContactLinks } from "./utils/contactLinks.js";
import { setSeo } from "./utils/seo.js";
import "./styles.css";

const app = document.querySelector("#app");
const contactLinks = createContactLinks(portfolio.person);

setSeo(portfolio.seo);

app.innerHTML = createPortfolioMarkup({
  portfolio,
  icons,
  ...contactLinks,
});

bindNavigation();
