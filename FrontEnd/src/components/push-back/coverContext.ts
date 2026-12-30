import { createContext, useContext } from "react";

/** true cât timp pagina acoperă complet hero-ul. În afara lui PushBack este mereu false. */
export const CoverContext = createContext(false);

/** Pentru hero-uri cu animații continue: când sunt acoperite, se pot opri. */
export const useIsCovered = () => useContext(CoverContext);
