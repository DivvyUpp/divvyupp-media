import React from 'react';
import {S250FastRide, S250FastRideCover, END_S250F} from './S250FastRide';
import {S303TellSomeone, S303TellSomeoneCover, END_S303T} from './S303TellSomeone';
import {S383AskMeFriday, S383AskMeFridayCover, END_S383} from './S383AskMeFriday';
import {S357NeverSold, S357NeverSoldCover, END_S357N} from './S357NeverSold';
import {S308R2, S308R2Cover, END_S308R} from './S308R2';
import {S413LunchApp, S413LunchAppCover, END_S413} from './S413LunchApp';
import {S407TwoSchedules, S407TwoSchedulesCover, END_S407} from './S407TwoSchedules';
import {S400SavingsOrDebt, S400SavingsOrDebtCover, END_S400} from './S400SavingsOrDebt';
import {S397Overtime, S397OvertimeCover, END_S397O} from './S397Overtime';
import {S398Retirement, S398RetirementCover, END_S398R} from './S398Retirement';
import {S308OwesHer, S308OwesHerCover, END_S308O} from './S308OwesHer';
import {S255Noncompete, S255NoncompeteCover, END_S255N} from './S255Noncompete';
import {C21SafeToSpend, C21Cover, END_C21} from './C21SafeToSpend';
import {X01PayingToFeelBad, X01Cover, END_X01} from './X01PayingToFeelBad';
import {X02ConstantFixing, X02Cover, END_X02} from './X02ConstantFixing';
import {X03ConstantFixingCouple, X03Cover, END_X03} from './X03ConstantFixingCouple';
import {C20SurpriseBills, C20Cover, END_C20} from './C20SurpriseBills';
import {C12Runway, C12Cover, END_C12} from './C12Runway';
import {C25GuiltFree, C25Cover, END_C25} from './C25GuiltFree';
import {C25BCoffee, C25BCover, END_C25B} from './C25BCoffee';
import {C04ThreeNumbers, C04Cover, END_C04} from './C04ThreeNumbers';
import {RaiseRule, RaiseRuleCover, END_RAISE} from './C06RaiseRule';
import {C24Forgettable, C24Cover, END_C24} from './C24Forgettable';
import {C18BabyRehearsal, C18Cover, END_C18} from './C18BabyRehearsal';
import {C02Alignment, C02ACover, END_C02A} from './C02Alignment';
import {S44Sisters, S44Cover, END_S44} from './S44Sisters';
import {Composition} from 'remotion';
import {S10Person, END_S10P, S10Cover} from './S10Person';
import {S17Ostrich, END_S17O, S17Cover} from './S17Ostrich';
import {TwoPlans, END_TP} from './TwoPlans';
import {TwoPlansCover} from './TwoPlansCover';
import {PaycheckStops, PaycheckStopsCover, END_PS} from './PaycheckStops';
import {HouseLadder, HouseLadderCover, END_HL} from './HouseLadder';
import {S11Dishes, S11DishesCover, END_S11D} from './S11Dishes';
import {MoneyLine, MoneyLineCover, END_ML1} from './MoneyLine';
import {S25Points, S25PointsCover, END_S25P} from './S25Points';
import {S29Limit, S29LimitCover, END_S29L} from './S29Limit';
import {S35TwoCards, S35TwoCardsCover, END_S35C} from './S35TwoCards';
import {S38Roundups, S38RoundupsCover, END_S38R} from './S38Roundups';
import {S32Reach, S32ReachCover, END_S32R} from './S32Reach';
import {S42Gap, S42GapCover, END_S42G} from './S42Gap';
import {C01FairSplit, C01FairSplitCover, END_C01} from './C01FairSplit';
import {A35PayOrder, A35Cover, END_A35} from './A35PayOrder';
import {A29RealLimit, A29Cover, END_A29} from './A29RealLimit';
import {A38PaydaySave, A38Cover, END_A38} from './A38PaydaySave';
import {A01NoQuestions, A01Cover, END_A01} from './A01NoQuestions';
import {C05MoneyDate, C05Cover, END_C05} from './C05MoneyDate';
import {B16OneIncome, B16Cover, END_B16} from './B16OneIncome';
import {C02SplitRanked, C02Cover, END_C02} from './C02SplitRanked';
import {C07Flights, C07Cover, END_C07} from './C07Flights';
import {C19OnePaycheck, C19Cover, END_C19} from './C19OnePaycheck';
import {C08Daycare, C08Cover, END_C08} from './C08Daycare';
import {C26YourHalf, C26Cover, END_C26} from './C26YourHalf';
import {S136BillsOrChores, S136Cover, END_S136} from './S136BillsOrChores';
import {S147InterestText, S147Cover, END_S147} from './S147InterestText';
import {S106Autopay, S106Cover, END_S106} from './S106Autopay';
import {S149BetterJob, S149Cover, END_S149} from './S149BetterJob';
import {C03WhoseSide, C03Cover, END_C03} from './C03WhoseSide';
import {D01, D02, D03, D04, D05, P01, F01} from './DRanked';
import {C06, C06Cover, C06Raccoon, END_C06} from './C06SheEarnsMore';
import {A32PutBack, A32Cover, END_A32} from './A32PutBack';
import {X25Bachelorette, X25Cover, END_X25} from './X25Bachelorette';
import {E25GiftExchange, E25Cover, END_E25} from './E25GiftExchange';
import {A07Upgrade, A07Cover, END_A07} from './A07Upgrade';
import {C08FortyNine, C08FCover, END_C08F} from './C08FortyNine';
import {B26RedFlag, B26Cover, END_B26} from './B26RedFlag';
import {C23SharedNumber, C23SharedNumberCover, END_C23} from './C23SharedNumber';
import {C10CarTest, C10Cover, END_C10} from './C10CarTest';
import {C11PaydayAudit, C11PaydayAuditCover, END_C11} from './C11PaydayAudit';
import {C13QuitNumber, C13QuitNumberCover, END_C13} from './C13QuitNumber';
import {C14BonusTwice, C14BonusTwiceCover, END_C14} from './C14BonusTwice';
import {C15PaymentTest, C15PaymentTestCover, END_C15P} from './C15PaymentTest';
import {C17SecondSalary, C17SecondSalaryCover, END_C17S} from './C17SecondSalary';
import {S162GoodMood, S162Cover, END_S162} from './S162GoodMood';
import {S160Desk, S160DeskCover, END_S160} from './S160Desk';
import {S166Counter, S166CounterCover, END_S166} from './S166Counter';
import {S177Cushion, S177CushionCover, END_S177} from './S177Cushion';
import {S193Windfall, S193WindfallCover, END_S193W} from './S193Windfall';
import {S203Stocks, S203StocksCover, END_S203S} from './S203Stocks';
import {S210FinalSay, S210FinalSayCover, END_S210F} from './S210FinalSay';
import {S204SickYear, S204SickYearCover, END_S204SY} from './S204SickYear';
import {C22RollingBudget, C22RollingBudgetCover, END_C22R} from './C22RollingBudget';

// Every Reel registers two compositions: the Reel and its designed cover (1 frame). Add new ones at the bottom.
const V = {fps: 30, width: 1080, height: 1920};
export const RemotionRoot: React.FC = () => (<>
  <Composition id="S10Person" component={S10Person} durationInFrames={END_S10P} {...V}/>
  <Composition id="S10Cover" component={S10Cover} durationInFrames={1} {...V}/>
  <Composition id="S17Ostrich" component={S17Ostrich} durationInFrames={END_S17O} {...V}/>
  <Composition id="S17Cover" component={S17Cover} durationInFrames={1} {...V}/>
  <Composition id="TwoPlans" component={TwoPlans} durationInFrames={END_TP} {...V}/>
  <Composition id="TwoPlansCover" component={TwoPlansCover} durationInFrames={1} {...V}/>
  <Composition id="PaycheckStops" component={PaycheckStops} durationInFrames={END_PS} {...V}/>
  <Composition id="PaycheckStopsCover" component={PaycheckStopsCover} durationInFrames={1} {...V}/>
  <Composition id="HouseLadder" component={HouseLadder} durationInFrames={END_HL} {...V}/>
  <Composition id="HouseLadderCover" component={HouseLadderCover} durationInFrames={1} {...V}/>
  <Composition id="S11Dishes" component={S11Dishes} durationInFrames={END_S11D} {...V}/>
  <Composition id="S11DishesCover" component={S11DishesCover} durationInFrames={1} {...V}/>
  <Composition id="MoneyLine" component={MoneyLine} durationInFrames={END_ML1} {...V}/>
  <Composition id="MoneyLineCover" component={MoneyLineCover} durationInFrames={1} {...V}/>
  <Composition id="S25Points" component={S25Points} durationInFrames={END_S25P} {...V}/>
  <Composition id="S25PointsCover" component={S25PointsCover} durationInFrames={1} {...V}/>
  <Composition id="S29Limit" component={S29Limit} durationInFrames={END_S29L} {...V}/>
  <Composition id="S29LimitCover" component={S29LimitCover} durationInFrames={1} {...V}/>
  <Composition id="S35TwoCards" component={S35TwoCards} durationInFrames={END_S35C} {...V}/>
  <Composition id="S35TwoCardsCover" component={S35TwoCardsCover} durationInFrames={1} {...V}/>
  <Composition id="S38Roundups" component={S38Roundups} durationInFrames={END_S38R} {...V}/>
  <Composition id="S38RoundupsCover" component={S38RoundupsCover} durationInFrames={1} {...V}/>
  <Composition id="S32Reach" component={S32Reach} durationInFrames={END_S32R} {...V}/>
  <Composition id="S32ReachCover" component={S32ReachCover} durationInFrames={1} {...V}/>
  <Composition id="S42Gap" component={S42Gap} durationInFrames={END_S42G} {...V}/>
  <Composition id="S42GapCover" component={S42GapCover} durationInFrames={1} {...V}/>
  <Composition id="C01FairSplit" component={C01FairSplit} durationInFrames={END_C01} {...V}/>
  <Composition id="C01FairSplitCover" component={C01FairSplitCover} durationInFrames={1} {...V}/>
  <Composition id="A35PayOrder" component={A35PayOrder} durationInFrames={END_A35} {...V}/>
  <Composition id="A35Cover" component={A35Cover} durationInFrames={1} {...V}/>
  <Composition id="A29RealLimit" component={A29RealLimit} durationInFrames={END_A29} {...V}/>
  <Composition id="A29Cover" component={A29Cover} durationInFrames={1} {...V}/>
  <Composition id="A38PaydaySave" component={A38PaydaySave} durationInFrames={END_A38} {...V}/>
  <Composition id="A38Cover" component={A38Cover} durationInFrames={1} {...V}/>
  <Composition id="A01NoQuestions" component={A01NoQuestions} durationInFrames={END_A01} {...V}/>
  <Composition id="A01Cover" component={A01Cover} durationInFrames={1} {...V}/>
  <Composition id="C05MoneyDate" component={C05MoneyDate} durationInFrames={END_C05} {...V}/>
  <Composition id="C05Cover" component={C05Cover} durationInFrames={1} {...V}/>
  <Composition id="B16OneIncome" component={B16OneIncome} durationInFrames={END_B16} {...V}/>
  <Composition id="B16Cover" component={B16Cover} durationInFrames={1} {...V}/>
  <Composition id="C02SplitRanked" component={C02SplitRanked} durationInFrames={END_C02} {...V}/>
  <Composition id="C02Cover" component={C02Cover} durationInFrames={1} {...V}/>
  <Composition id="C07Flights" component={C07Flights} durationInFrames={END_C07} {...V}/>
  <Composition id="C07Cover" component={C07Cover} durationInFrames={1} {...V}/>
  <Composition id="C19OnePaycheck" component={C19OnePaycheck} durationInFrames={END_C19} {...V}/>
  <Composition id="C19Cover" component={C19Cover} durationInFrames={1} {...V}/>
  <Composition id="C08Daycare" component={C08Daycare} durationInFrames={END_C08} {...V}/>
  <Composition id="C08Cover" component={C08Cover} durationInFrames={1} {...V}/>
  <Composition id="C26YourHalf" component={C26YourHalf} durationInFrames={END_C26} {...V}/>
  <Composition id="C26Cover" component={C26Cover} durationInFrames={1} {...V}/>
  <Composition id="S136BillsOrChores" component={S136BillsOrChores} durationInFrames={END_S136} {...V}/>
  <Composition id="S136Cover" component={S136Cover} durationInFrames={1} {...V}/>
  <Composition id="S147InterestText" component={S147InterestText} durationInFrames={END_S147} {...V}/>
  <Composition id="S147Cover" component={S147Cover} durationInFrames={1} {...V}/>
  <Composition id="S106Autopay" component={S106Autopay} durationInFrames={END_S106} {...V}/>
  <Composition id="S106Cover" component={S106Cover} durationInFrames={1} {...V}/>
  <Composition id="S149BetterJob" component={S149BetterJob} durationInFrames={END_S149} {...V}/>
  <Composition id="S149Cover" component={S149Cover} durationInFrames={1} {...V}/>
  <Composition id="C03WhoseSide" component={C03WhoseSide} durationInFrames={END_C03} {...V}/>
  <Composition id="C03Cover" component={C03Cover} durationInFrames={1} {...V}/>
  <Composition id="D01Reel" component={D01.Reel} durationInFrames={D01.END} {...V}/>
  <Composition id="D01Cover" component={D01.Cover} durationInFrames={1} {...V}/>
  <Composition id="D02Reel" component={D02.Reel} durationInFrames={D02.END} {...V}/>
  <Composition id="D02Cover" component={D02.Cover} durationInFrames={1} {...V}/>
  <Composition id="D03Reel" component={D03.Reel} durationInFrames={D03.END} {...V}/>
  <Composition id="D03Cover" component={D03.Cover} durationInFrames={1} {...V}/>
  <Composition id="D04Reel" component={D04.Reel} durationInFrames={D04.END} {...V}/>
  <Composition id="D04Cover" component={D04.Cover} durationInFrames={1} {...V}/>
  <Composition id="D05Reel" component={D05.Reel} durationInFrames={D05.END} {...V}/>
  <Composition id="D05Cover" component={D05.Cover} durationInFrames={1} {...V}/>
  <Composition id="P01Reel" component={P01.Reel} durationInFrames={P01.END} {...V}/>
  <Composition id="P01Cover" component={P01.Cover} durationInFrames={1} {...V}/>
  <Composition id="F01Reel" component={F01.Reel} durationInFrames={F01.END} {...V}/>
  <Composition id="F01Cover" component={F01.Cover} durationInFrames={1} {...V}/>
  <Composition id="C06Reel" component={C06} durationInFrames={END_C06} {...V}/>
  <Composition id="C06Cover" component={C06Cover} durationInFrames={1} {...V}/>
  <Composition id="C06RaccoonReel" component={C06Raccoon} durationInFrames={END_C06} {...V}/>
  <Composition id="A32PutBack" component={A32PutBack} durationInFrames={END_A32} {...V}/>
  <Composition id="A32Cover" component={A32Cover} durationInFrames={1} {...V}/>
  <Composition id="C20SurpriseBills" component={C20SurpriseBills} durationInFrames={END_C20} {...V}/>
  <Composition id="C20Cover" component={C20Cover} durationInFrames={1} {...V}/>
  <Composition id="C12Runway" component={C12Runway} durationInFrames={END_C12} {...V}/>
  <Composition id="C12Cover" component={C12Cover} durationInFrames={1} {...V}/>
  <Composition id="C21SafeToSpend" component={C21SafeToSpend} durationInFrames={END_C21} {...V}/>
  <Composition id="C21Cover" component={C21Cover} durationInFrames={1} {...V}/>
  <Composition id="X01PayingToFeelBad" component={X01PayingToFeelBad} durationInFrames={END_X01} {...V}/>
  <Composition id="X01Cover" component={X01Cover} durationInFrames={1} {...V}/>
  <Composition id="X02ConstantFixing" component={X02ConstantFixing} durationInFrames={END_X02} {...V}/>
  <Composition id="X02Cover" component={X02Cover} durationInFrames={1} {...V}/>
  <Composition id="X03ConstantFixingCouple" component={X03ConstantFixingCouple} durationInFrames={END_X03} {...V}/>
  <Composition id="X03Cover" component={X03Cover} durationInFrames={1} {...V}/>
  <Composition id="C25GuiltFree" component={C25GuiltFree} durationInFrames={END_C25} {...V}/>
  <Composition id="C25Cover" component={C25Cover} durationInFrames={1} {...V}/>
  <Composition id="C25BCoffee" component={C25BCoffee} durationInFrames={END_C25B} {...V}/>
  <Composition id="C25BCover" component={C25BCover} durationInFrames={1} {...V}/>
  <Composition id="C04ThreeNumbers" component={C04ThreeNumbers} durationInFrames={END_C04} {...V}/>
  <Composition id="C04Cover" component={C04Cover} durationInFrames={1} {...V}/>
  <Composition id="RaiseRule" component={RaiseRule} durationInFrames={END_RAISE} {...V}/>
  <Composition id="RaiseRuleCover" component={RaiseRuleCover} durationInFrames={1} {...V}/>
  <Composition id="C24Forgettable" component={C24Forgettable} durationInFrames={END_C24} {...V}/>
  <Composition id="C24Cover" component={C24Cover} durationInFrames={1} {...V}/>
  <Composition id="C18BabyRehearsal" component={C18BabyRehearsal} durationInFrames={END_C18} {...V}/>
  <Composition id="C18Cover" component={C18Cover} durationInFrames={1} {...V}/>
  <Composition id="C02Alignment" component={C02Alignment} durationInFrames={END_C02A} {...V}/>
  <Composition id="C02ACover" component={C02ACover} durationInFrames={1} {...V}/>
  <Composition id="S44Sisters" component={S44Sisters} durationInFrames={END_S44} {...V}/>
  <Composition id="S44Cover" component={S44Cover} durationInFrames={1} {...V}/>
  <Composition id="X25Bachelorette" component={X25Bachelorette} durationInFrames={END_X25} {...V}/>
  <Composition id="X25Cover" component={X25Cover} durationInFrames={1} {...V}/>
  <Composition id="E25GiftExchange" component={E25GiftExchange} durationInFrames={END_E25} {...V}/>
  <Composition id="E25Cover" component={E25Cover} durationInFrames={1} {...V}/>
  <Composition id="A07Upgrade" component={A07Upgrade} durationInFrames={END_A07} {...V}/>
  <Composition id="A07Cover" component={A07Cover} durationInFrames={1} {...V}/>
  <Composition id="C08FortyNine" component={C08FortyNine} durationInFrames={END_C08F} {...V}/>
  <Composition id="C08FCover" component={C08FCover} durationInFrames={1} {...V}/>
  <Composition id="C10CarTest" component={C10CarTest} durationInFrames={END_C10} {...V}/>
  <Composition id="C10Cover" component={C10Cover} durationInFrames={1} {...V}/>
  <Composition id="C11PaydayAudit" component={C11PaydayAudit} durationInFrames={END_C11} {...V}/>
  <Composition id="C11PaydayAuditCover" component={C11PaydayAuditCover} durationInFrames={1} {...V}/>
  <Composition id="C13QuitNumber" component={C13QuitNumber} durationInFrames={END_C13} {...V}/>
  <Composition id="C13QuitNumberCover" component={C13QuitNumberCover} durationInFrames={1} {...V}/>
  <Composition id="C14BonusTwice" component={C14BonusTwice} durationInFrames={END_C14} {...V}/>
  <Composition id="C14BonusTwiceCover" component={C14BonusTwiceCover} durationInFrames={1} {...V}/>
  <Composition id="S162GoodMood" component={S162GoodMood} durationInFrames={END_S162} {...V}/>
  <Composition id="S162Cover" component={S162Cover} durationInFrames={1} {...V}/>
  <Composition id="S160Desk" component={S160Desk} durationInFrames={END_S160} {...V}/>
  <Composition id="S160DeskCover" component={S160DeskCover} durationInFrames={1} {...V}/>
  <Composition id="S166Counter" component={S166Counter} durationInFrames={END_S166} {...V}/>
  <Composition id="S166CounterCover" component={S166CounterCover} durationInFrames={1} {...V}/>
  <Composition id="S177Cushion" component={S177Cushion} durationInFrames={END_S177} {...V}/>
  <Composition id="S177CushionCover" component={S177CushionCover} durationInFrames={1} {...V}/>
  <Composition id="B26RedFlag" component={B26RedFlag} durationInFrames={END_B26} {...V}/>
  <Composition id="B26Cover" component={B26Cover} durationInFrames={1} {...V}/>
  <Composition id="C15PaymentTest" component={C15PaymentTest} durationInFrames={END_C15P} {...V}/>
  <Composition id="C15PaymentTestCover" component={C15PaymentTestCover} durationInFrames={1} {...V}/>
  <Composition id="C17SecondSalary" component={C17SecondSalary} durationInFrames={END_C17S} {...V}/>
  <Composition id="C17SecondSalaryCover" component={C17SecondSalaryCover} durationInFrames={1} {...V}/>
  <Composition id="C23SharedNumber" component={C23SharedNumber} durationInFrames={END_C23} {...V}/>
  <Composition id="C23SharedNumberCover" component={C23SharedNumberCover} durationInFrames={1} {...V}/>
  <Composition id="S193Windfall" component={S193Windfall} durationInFrames={END_S193W} {...V}/>
  <Composition id="S193WindfallCover" component={S193WindfallCover} durationInFrames={1} {...V}/>
  <Composition id="S203Stocks" component={S203Stocks} durationInFrames={END_S203S} {...V}/>
  <Composition id="S203StocksCover" component={S203StocksCover} durationInFrames={1} {...V}/>
  <Composition id="S210FinalSay" component={S210FinalSay} durationInFrames={END_S210F} {...V}/>
  <Composition id="S210FinalSayCover" component={S210FinalSayCover} durationInFrames={1} {...V}/>
  <Composition id="S204SickYear" component={S204SickYear} durationInFrames={END_S204SY} {...V}/>
  <Composition id="S204SickYearCover" component={S204SickYearCover} durationInFrames={1} {...V}/>
  <Composition id="C22RollingBudget" component={C22RollingBudget} durationInFrames={END_C22R} {...V}/>
  <Composition id="C22RollingBudgetCover" component={C22RollingBudgetCover} durationInFrames={1} {...V}/>
  <Composition id="S250FastRide" component={S250FastRide} durationInFrames={END_S250F} {...V}/>
  <Composition id="S250FastRideCover" component={S250FastRideCover} durationInFrames={1} {...V}/>
  <Composition id="S255Noncompete" component={S255Noncompete} durationInFrames={END_S255N} {...V}/>
  <Composition id="S255NoncompeteCover" component={S255NoncompeteCover} durationInFrames={1} {...V}/>
  <Composition id="S303TellSomeone" component={S303TellSomeone} durationInFrames={END_S303T} {...V}/>
  <Composition id="S303TellSomeoneCover" component={S303TellSomeoneCover} durationInFrames={1} {...V}/>
  <Composition id="S308OwesHer" component={S308OwesHer} durationInFrames={END_S308O} {...V}/>
  <Composition id="S308R2" component={S308R2} durationInFrames={END_S308R} {...V}/>
  <Composition id="S308R2Cover" component={S308R2Cover} durationInFrames={1} {...V}/>
  <Composition id="S413LunchApp" component={S413LunchApp} durationInFrames={END_S413} {...V}/>
  <Composition id="S413LunchAppCover" component={S413LunchAppCover} durationInFrames={1} {...V}/>
  <Composition id="S407TwoSchedules" component={S407TwoSchedules} durationInFrames={END_S407} {...V}/>
  <Composition id="S407TwoSchedulesCover" component={S407TwoSchedulesCover} durationInFrames={1} {...V}/>
  <Composition id="S400SavingsOrDebt" component={S400SavingsOrDebt} durationInFrames={END_S400} {...V}/>
  <Composition id="S400SavingsOrDebtCover" component={S400SavingsOrDebtCover} durationInFrames={1} {...V}/>
  <Composition id="S397Overtime" component={S397Overtime} durationInFrames={END_S397O} {...V}/>
  <Composition id="S397OvertimeCover" component={S397OvertimeCover} durationInFrames={1} {...V}/>
  <Composition id="S398Retirement" component={S398Retirement} durationInFrames={END_S398R} {...V}/>
  <Composition id="S398RetirementCover" component={S398RetirementCover} durationInFrames={1} {...V}/>
  <Composition id="S308OwesHerCover" component={S308OwesHerCover} durationInFrames={1} {...V}/>
  <Composition id="S383AskMeFriday" component={S383AskMeFriday} durationInFrames={END_S383} {...V}/>
  <Composition id="S383AskMeFridayCover" component={S383AskMeFridayCover} durationInFrames={1} {...V}/>
  <Composition id="S357NeverSold" component={S357NeverSold} durationInFrames={END_S357N} {...V}/>
  <Composition id="S357NeverSoldCover" component={S357NeverSoldCover} durationInFrames={1} {...V}/>
</>);
