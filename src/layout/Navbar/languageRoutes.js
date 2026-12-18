const languageRoutes = {
  "/IntroductionPageEnglish": "/IntroductionPageHindi",
  "/NearBySitesEnglish": "/NearBySitesHindi",
  "/TempleAdministrationEnglish": "/TempleAdministrationHindi",
  "/WorshipAndRitualsEnglish": "/WorshipAndRitualsHindi",
  "/FestivalsAndRitualsEnglish": "/FestivalsAndRitualsHindi",
  "/AnnualFairEnglish": "/AnnualFairHindi",
  "/DonationEnglish": "/DonationHindi",
  "/WebsiteDevelopMentEnglish": "/WebsiteDevelopmentHindi",
  "/WebsiteDevelopmentEnglish": "/WebsiteDevelopmentHindi",
  "/IntroductionPageHindi": "/IntroductionPageEnglish",
  "/NearBySitesHindi": "/NearBySitesEnglish",
  "/TempleAdministrationHindi": "/TempleAdministrationEnglish",
  "/WorshipAndRitualsHindi": "/WorshipAndRitualsEnglish",
  "/FestivalsAndRitualsHindi": "/FestivalsAndRitualsEnglish",
  "/AnnualFairHindi": "/AnnualFairEnglish",
  "/DonationHindi": "/DonationEnglish",
  "/WebsiteDevelopmentHindi": "/WebsiteDevelopMentEnglish",
  "/WebsiteDevelopMentHindi": "/WebsiteDevelopMentEnglish",
};

export default function getLanguageRoute(pathname) {
  return languageRoutes[pathname] || "/";
}
