// Registry of data-driven pages (route slug -> content). Generated from the files in this folder.
import type { PageContent } from "../types";
import p_1_jour_retraites_metamorphose_avec_alex_et_guy from "./1-jour-retraites-metamorphose-avec-alex-et-guy";
import p_7_day_nervous_system_and_breathwork_retreat_ubud_bali from "./7-day-nervous-system-and-breathwork-retreat-ubud-bali";
import p_7_jours_retraites_metamorphose_margaux_alexandre from "./7-jours-retraites-metamorphose-margaux-alexandre";
import p_7_jours_retraites_metamorphose from "./7-jours-retraites-metamorphose";
import p_about_breathingcold from "./about-breathingcold";
import p_bali_thank_you from "./bali-thank-you";
import p_breathwork_facilitator_training_bali from "./breathwork-facilitator-training-bali";
import p_breathwork_online_course from "./breathwork-online-course";
import p_breathwork_icebath_experience from "./breathwork_icebath_experience";
import p_conquer_stress_through_breath from "./conquer-stress-through-breath";
import p_contact from "./contact";
import p_free_5_day_breathwork_online_course from "./free-5-day-breathwork-online-course";
import p_graduates from "./graduates";
import p_limitedless_2021_x from "./limitedless-2021-x";
import p_live_breathwork_authentic_relating_circling from "./live-breathwork-authentic-relating-circling";
import p_online_thank_you from "./online-thank-you";
import p_online from "./online";
import p_private_retreat from "./private_retreat";
import p_start_here_free_breathwork_masterclass from "./start-here-free-breathwork-masterclass";
import p_stress2strength from "./stress2strength";

export const pages: PageContent[] = [
  p_1_jour_retraites_metamorphose_avec_alex_et_guy,
  p_7_day_nervous_system_and_breathwork_retreat_ubud_bali,
  p_7_jours_retraites_metamorphose_margaux_alexandre,
  p_7_jours_retraites_metamorphose,
  p_about_breathingcold,
  p_bali_thank_you,
  p_breathwork_facilitator_training_bali,
  p_breathwork_online_course,
  p_breathwork_icebath_experience,
  p_conquer_stress_through_breath,
  p_contact,
  p_free_5_day_breathwork_online_course,
  p_graduates,
  p_limitedless_2021_x,
  p_live_breathwork_authentic_relating_circling,
  p_online_thank_you,
  p_online,
  p_private_retreat,
  p_start_here_free_breathwork_masterclass,
  p_stress2strength,
];

export const getPage = (slug: string) => pages.find((p) => p.slug === slug);
