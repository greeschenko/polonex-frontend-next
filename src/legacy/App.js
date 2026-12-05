import React, { lazy, Suspense } from "react";
//import React, { lazy } from "react";
const SignIn = lazy(() => import("./SignIn.js"));
const EmailConfirm = lazy(() => import("./EmailConfirm.js"));
//import Layout from "./Layout.js";
const Test = lazy(() => import("./Test.js"));
const ChangePass = lazy(() => import("./ChangePass.js"));
const ChangePassMsg = lazy(() => import("./ChangePassMsg.js"));
const SignRe = lazy(() => import("./SignRe.js"));
const SignReMsg = lazy(() => import("./SignReMsg.js"));
const SignUp = lazy(() => import("./SignUp.js"));
const SignUp2 = lazy(() => import("./SignUp2.js"));
const SignUp3 = lazy(() => import("./SignUp3.js"));
const SignUp4 = lazy(() => import("./SignUp4.js"));
const SignUp5 = lazy(() => import("./SignUp5.js"));
const SignUp6 = lazy(() => import("./SignUp6.js"));
const ViewOne = lazy(() => import("./auction/ViewOne.js"));
const AuctionFormUz = lazy(() => import("./auction/form/AuctionFormUz.js"));
const AuctionFormUzDutch = lazy(() => import("./auction/form/AuctionFormUzDutch.js"));
const AuctionFormSelect = lazy(() => import("./auction/form/AuctionFormSelect.js"));
const AuctionFormTimber = lazy(() => import("./auction/form/AuctionFormTimber.js"));
const AuctionFormTimberMulti = lazy(() => import("./auction/form/AuctionFormTimberMulti.js"));

const AuctionFormLPLease = lazy(() => import("./auction/legitimatePropertyLease/AuctionFormLPLease.js"));
const AuctionFormLPLeaseDutch = lazy(() => import("./auction/legitimatePropertyLease/AuctionFormLPLeaseDutch.js"));
const AuctionFormLPLeasePriority = lazy(() => import("./auction/legitimatePropertyLease/AuctionFormLPLeasePriority.js"));

const AuctionFormLandArrested = lazy(() => import("./auction/landArrested/AuctionForm.js"));
const AuctionFormLandArrestedWA = lazy(() => import("./auction/landArrested/AuctionFormWA.js"));
const AuctionFormLandArrestedPriority = lazy(() => import("./auction/landArrested/AuctionFormPriority.js"));

const AuctionFormLandRental = lazy(() => import("./auction/landRental/AuctionForm.js"));
const AuctionFormLandSell = lazy(() => import("./auction/landSell/AuctionForm.js"));
const AuctionFormLandSellPriorityEn = lazy(() => import("./auction/landSellPriorityEn/AuctionForm.js"));
const AuctionFormLandSellPriorityEnCT = lazy(() => import("./auction/landSellPriorityEn/AuctionFormCT.js"));

const AuctionFormAPE = lazy(() => import("./auction/armaProperty/AuctionForm.js"));
const AuctionFormAPD = lazy(() => import("./auction/armaProperty/AuctionFormDutch.js"));

const AuctionFormBasicSell = lazy(() => import("./auction/basicSell/AuctionForm.js"));
const AuctionFormBasicSellDutch = lazy(() => import("./auction/basicSellDutch/AuctionForm.js"));
const AuctionFormBasicSellWA = lazy(() => import("./auction/basicSellWA/AuctionForm.js"));


const AuctionFormSAE = lazy(() => import("./auction/sanctionedAssets-english/AuctionForm.js"));
const AuctionFormSAD = lazy(() => import("./auction/sanctionedAssets-dutch/AuctionForm.js"));

const AuctionFormNLE = lazy(() => import("./auction/nonperformingLoans/AuctionForm.js"));
const AuctionFormNLD = lazy(() => import("./auction/nonperformingLoans/AuctionFormDutch.js"));

const AuctionFormRLE = lazy(() => import("./auction/regulationsPropertyLease/AuctionForm.js"));
const AuctionFormRLD = lazy(() => import("./auction/regulationsPropertyLease/AuctionFormDutch.js"));
const AuctionFormRLP = lazy(() => import("./auction/regulationsPropertyLease/AuctionFormPriority.js"));

const AuctionFormCLE = lazy(() => import("./auction/commercialPropertyLease/AuctionForm.js"));
const AuctionFormCLD = lazy(() => import("./auction/commercialPropertyLease/AuctionFormDutch.js"));
const AuctionFormCLP = lazy(() => import("./auction/commercialPropertyLease/AuctionFormPriority.js"));

const AuctionFormSPE = lazy(() => import("./auction/smallPrivatization/AuctionForm.js"));
const AuctionFormLPE = lazy(() => import("./auction/largePrivatization/AuctionForm.js"));

const AuctionFormSimpleSellWA = lazy(() => import("./auction/simpleSellWA/AuctionForm.js"));

const AuctionFormCommercialSell = lazy(() => import("./auction/commercialSell/AuctionForm.js"));
const AuctionFormCommercialSellDutch = lazy(() => import("./auction/commercialSellDutch/AuctionForm.js"));
const AuctionFormCSP = lazy(() => import("./auction/commercialSellPriority/AuctionFormPriority.js"));

const AuctionFormAlienation = lazy(() => import("./auction/alienation/AuctionForm.js"));

const AuctionFormSubsoil = lazy(() => import("./auction/subsoil/AuctionForm.js"));
const AuctionFormSubsoilDutch = lazy(() => import("./auction/subsoilDutch/AuctionForm.js"));

const AuctionFormBankRuptcyAfter = lazy(() => import("./auction/bankRuptcy/AuctionFormAfter.js"));
const AuctionFormBankRuptcy = lazy(() => import("./auction/bankRuptcy/AuctionForm.js"));
const AuctionFormBankRuptcyDutch = lazy(() => import("./auction/bankRuptcy/AuctionFormDutch.js"));
const AuctionFormBankRuptcyWA = lazy(() => import("./auction/bankRuptcy/AuctionFormWA.js"));

const Drafts = lazy(() => import("./auction/Drafts.js"));
const Bids = lazy(() => import("./admin/Bids.js"));
const UzAutoUsers = lazy(() => import("./admin/UzAutoUsers.js"));
const Recomendations = lazy(() => import("./admin/Recomendations.js"));
const UsersRecomendations = lazy(() => import("./admin/UsersRecomendations.js"));
const Sysmsgs = lazy(() => import("./sysmsgs/Main.js"));

const Favor = lazy(() => import("./user/Favor.js"));
const MyAuctions = lazy(() => import("./user/MyAuctions.js"));
const Profile = lazy(() => import("./user/Profile.js"));
const Wallet = lazy(() => import("./user/Wallet.js"));

const DiyaUserReg = lazy(() => import("./user/DiyaUserReg.js"));

const Help = lazy(() => import("./pages/Help.js"));
const Tariffs = lazy(() => import("./pages/Tariffs.js"));

import Loader from "./components/Loader.js";

const Register = lazy(() => import("./register/Register.js"));
const RegisterObjectForm = lazy(() => import("./register/RegisterObjectForm.js"));
const RegisterObjectOne = lazy(() => import("./register/RegisterObjectOne.js"));
const LeaseAction = lazy(() => import("./register/LeaseAction.js"));
const LeaseActionOne = lazy(() => import("./register/LeaseActionOne.js"));
const LeaseActionForm = lazy(() => import("./register/LeaseActionForm.js"));
const LeaseRequest = lazy(() => import("./register/LeaseRequest.js"));
const LeaseRequestOne = lazy(() => import("./register/LeaseRequestOne.js"));
const LeaseRequestForm = lazy(() => import("./register/LeaseRequestForm.js"));
const LeaseContracts = lazy(() => import("./register/LeaseContracts.js"));
const LeaseContractsForm = lazy(() => import("./register/LeaseContractsForm.js"));
const LeaseContractsOne = lazy(() => import("./register/LeaseContractsOne.js"));

const Assets = lazy(() => import("./register/Assets.js"));
const AssetsOne = lazy(() => import("./register/AssetsOne.js"));
const AssetsForm = lazy(() => import("./register/AssetsForm.js"));

const Execution = lazy(() => import("./register/execution/All.js"));
const ExecutionOne = lazy(() => import("./register/execution/One.js"));

const Announcement = lazy(() => import("./register/announcement/All.js"));
const AnnouncementOne = lazy(() => import("./register/announcement/One.js"));
const AnnouncementForm = lazy(() => import("./register/announcement/Form.js"));
const ImprovementsAnnouncement = lazy(() => import("./register/improvements_announcement/All.js"));

const ImprovementsAnnouncementOne = lazy(() => import("./register/improvements_announcement/One.js"));

const ImprovementsAnnouncementForm = lazy(() => import("./register/improvements_announcement/Form.js"));

const CompensationAnnouncement = lazy(() => import("./register/compensation_announcement/All.js"));

const CompensationAnnouncementOne = lazy(() => import("./register/compensation_announcement/One.js"));

const CompensationAnnouncementForm = lazy(() => import("./register/compensation_announcement/Form.js"));

const SanctionedAuctionChainForm = lazy(() => import("./register/sanctionedAuctionChain/AuctionForm.js"));
const SanctionedOne = lazy(() => import("./register/sanctionedAuctionChain/One.js"));

const Redemption = lazy(() => import("./register/redemption/All.js"));
const RedemptionOne = lazy(() => import("./register/redemption/One.js"));
const RedemptionForm = lazy(() => import("./register/redemption/Form.js"));

const AssetsLarge = lazy(() => import("./register/largePrivatization/asset/Assets.js"));
const AssetsLargeOne = lazy(() => import("./register/largePrivatization/asset/AssetsOne.js"));
const AssetsLargeForm = lazy(() => import("./register/largePrivatization/asset/AssetsForm.js"));

const ExecutionLarge = lazy(() => import("./register/largePrivatization/execution/All.js"));
const ExecutionLargeOne = lazy(() => import("./register/largePrivatization/execution/One.js"));

const AnnouncementLarge = lazy(() => import("./register/largePrivatization/announcement/All.js"));
const AnnouncementLargeOne = lazy(() => import("./register/largePrivatization/announcement/One.js"));
const AnnouncementLargeForm = lazy(() => import("./register/largePrivatization/announcement/Form.js"));

const RedemptionLarge = lazy(() => import("./register/largePrivatization/redemption/All.js"));
const RedemptionLargeOne = lazy(() => import("./register/largePrivatization/redemption/One.js"));
const RedemptionLargeForm = lazy(() => import("./register/largePrivatization/redemption/Form.js"));

const Instruction = lazy(() => import("./Instruction.js"));
import Landing from "./landing/Main.js";
import NewLanding from "./landing/NewMain";
import NotReact from "./landing/NotReact.js";
const Workgroups = lazy(() => import("./workgroups/Main.js"));

import { createMuiTheme, ThemeProvider } from "@material-ui/core/styles";
//import purple from "@material-ui/core/colors/purple";
//import green from "@material-ui/core/colors/green";

//import Hidden from "@material-ui/core/Hidden";

import ErrorBoundary from "./components/ErrorBoundary.js";

import MainMenu from "./landing/MainMenu.js";

import useMediaQuery from "@material-ui/core/useMediaQuery";

import Footer from "./landing/Footer.js";
//const Footer = lazy(() => import('./landing/Footer.js'));

const Cdb2 = lazy(() => import("./cdb2/Cdb2.js"));
const Dashboard = lazy(() => import("./admin/Dashboard.js"));
const AgentPage = lazy(() => import("./agent/Main.js"));
const AgentPageOne = lazy(() => import("./agent/One.js"));

const Publishrequests = lazy(() => import("./auction/Publishrequests.js"));
const AITags = lazy(() => import("./admin/AITags/main.js"));
const AuditLogs = lazy(() => import("./admin/AuditLogs/main.js"));
const AdminAuctionList = lazy(() => import("./admin_auction/AdminAuctionList.js"));
const AdminAuctionForm = lazy(() => import("./admin_auction/AdminAuctionForm.js"));
const AdminAuctionOne = lazy(() => import("./admin_auction/AdminAuctionOne.js"));

const theme = createMuiTheme({
    palette: {
        primary: {
            main: "#666fef",
        },
        secondary: {
            main: "#EC7F5A",
            contrastText: "#fff",
        },
    },
    typography: {
        fontFamily: ["TTNorms-Medium", "Roboto", "Arial", "sans-serif"].join(","),
    },
});

const KNOWN_PAGES = new Set([
    "agentpage",
    "agentpageone",
    "aitags",
    "announcementform",
    "announcementlargeform",
    "announcementlargeone",
    "announcementone",
    "announcements",
    "announcementsLarge",
    "assetform",
    "assetlargeform",
    "assetlargeone",
    "assetone",
    "assets",
    "assetsLarge",
    "auditlogs",
    "bids",
    "cdb2",
    "changepass",
    "changepassmsg",
    "compensationannouncementone",
    "compensationannouncements",
    "compensationform",
    "dashboard",
    "diyauserreg",
    "drafts",
    "emailconfirm",
    "execution",
    "executionLarge",
    "executionlargeone",
    "executionone",
    "favor",
    "form_alienation",
    "form_APD",
    "form_APE",
    "form_bankRuptcy",
    "form_bankRuptcy_after",
    "form_bankRuptcyDutch",
    "form_bankRuptcyWA",
    "form_basicSell",
    "form_basicSellDutch",
    "form_basicSellWA",
    "form_CLD",
    "form_CLE",
    "form_CLP",
    "form_commercialSell",
    "form_commercialSellDutch",
    "form_CSP",
    "form_JSC",
    "form_landArrested",
    "form_landArrestedPriority",
    "form_landArrestedWA",
    "form_landRental",
    "form_landSell",
    "form_landSell_priorityEn",
    "form_landSell_priorityEnCT",
    "form_LPE",
    "form_LPLease",
    "form_LPLease_dutch",
    "form_LPLease_priority",
    "form_NLD",
    "form_NLE",
    "form_RLD",
    "form_RLE",
    "form_RLP",
    "form_SAD",
    "form_SAE",
    "form_simpleSellWA",
    "form_SPE",
    "form_subsoil",
    "form_subsoil_dutch",
    "form_timber",
    "form_timber_multiawards",
    "form_uz",
    "form_uz_dutch",
    "help",
    "improvementsannouncementone",
    "improvementsannouncements",
    "improvementsform",
    "instruction",
    "landing",
    "leaseaction",
    "leaseactionform",
    "leaseactionone",
    "leasecontractone",
    "leasecontracts",
    "leasecontractsform",
    "leaserequest",
    "leaserequestform",
    "leaserequestone",
    "myauctions",
    "newlanding",
    "notreact",
    "oldlanding",
    "polonexauctionsall",
    "polonexauctionscreate",
    "polonexauctionsone",
    "profile",
    "publishrequest",
    "recomendations",
    "redemption",
    "redemptionform",
    "redemptionLarge",
    "redemptionlargeform",
    "redemptionlargeone",
    "redemptionone",
    "register",
    "registerobjectform",
    "registerobjectone",
    "sanctionedone",
    "selectform",
    "signin",
    "signre",
    "signremsg",
    "signup",
    "signup2",
    "signup3",
    "signup4",
    "signup5",
    "signup6",
    "sysmsgs",
    "tariffs",
    "test",
    "usersrecomendations",
    "uzautousers",
    "wallet",
    "workgroups",
]);

export default function App() {
    let [page, setPage] = React.useState("layout");
    const [urlchange, setUrlchange] = React.useState(0);
    const [isGuest, setIsGuest] = React.useState(false);
    let [userdata, setUserdata] = React.useState({});
    const [rememberuser, setRememberuser] = React.useState(false);
    const [id, setId] = React.useState("");
    const [id2, setId2] = React.useState("");
    const [objectid, setObjectId] = React.useState("");
    const [objectid2, setObjectId2] = React.useState("");
    const [draftid, setDraftId] = React.useState(0);
    const [dataforedit, setDataForEdit] = React.useState({});
    const [dataforuse, setDataForUse] = React.useState({});

    const [openloader, setOpenLoader] = React.useState(false);

    const prodlist = ["polonex.com.ua", "skyline.auction"];

    const isMobile = useMediaQuery(theme.breakpoints.down("xs"));

    const isTest = () => {
        var domain = window.location.hostname;
        if (!prodlist.includes(domain)) {
            return true;
        }
        return false;
    };

    const config = {
        //PRODOCURL: "https://procedure-sandbox.prozorro.sale",
        //PROAUCTURL: "https://auction-sandbox.prozorro.sale",
        PROISTEST: isTest(),
        PRODOCURL: isTest() ? "https://procedure-sandbox.prozorro.sale" : "https://procedure.prozorro.sale",
        PROAUCTURL: isTest() ? "https://auction-sandbox.prozorro.sale" : "https://auction.prozorro.sale",
        PROUSERID: window.PROUSERID,
        PROUSEREMAIL: window.PROUSEREMAIL,
        PROUSERROLE: window.PROUSERROLE,
        PROUSERTOCKEN: window.PROUSERTOCKEN,
        PROUSERINFO: window.PROUSERINFO,
        PROUSERCRYPTINFO: window.PROUSERCRYPTINFO,
        PROUSERREGISTERPERMISIONS: window.PROUSERREGISTERPERMISIONS,
        PROUSERPERMISIONS: window.PROUSERPERMISIONS,
        PROUSERWORKGROUP: window.PROUSERWORKGROUP,
        PROUSERISAGENT: window.PROUSERISAGENT,
        PROUSEROTHERINFO: window.PROUSEROTHERINFO,
    };

    const useReactPath = () => {
        const [path, setPath] = React.useState(window.location.hash);
        const listenToPopstate = () => {
            const winPath = window.location.hash;
            setPath(winPath);
        };
        React.useEffect(() => {
            window.addEventListener("popstate", listenToPopstate);
            return () => {
                window.removeEventListener("popstate", listenToPopstate);
            };
        }, []);
        return path;
    };

    const hash = useReactPath();

    if (isTest()) {
        console.log(config);
    }

    if (sessionStorage.usertoken != undefined) {
        userdata = {
            id: sessionStorage.userid,
            token: sessionStorage.usertoken,
            email: sessionStorage.useremail,
            role: sessionStorage.userrole,
            avatar: sessionStorage.useravatar,
        };
        page = "layout";
    } else if (localStorage.usertoken != undefined) {
        userdata = {
            id: localStorage.userid,
            token: localStorage.usertoken,
            email: localStorage.useremail,
            role: localStorage.userrole,
            avatar: sessionStorage.useravatar,
        };
        page = "layout";
    }

    var url_string = window.location.href;
    var url = new URL(url_string);
    var repasstoken = url.searchParams.get("repasstoken");
    var token = url.searchParams.get("token");
    if (repasstoken != null) {
        page = "changepass";
    }

    if (token != null) {
        page = "emailconfirm";
    }

    React.useEffect(() => {
        var url_string = window.location.href;
        var url = new URL(url_string);
        var path = url.pathname;
        var words = path.split("/");
        console.log("PATH WORDS");
        console.log(words);

        if (
            words[1] &&
            (words[1] == "prozorrosale2" || words[1] == "prozorrosale" || words[1] == "loger" || words[1].indexOf(".html") != -1)
        ) {
            setPage("notreact");
        } else if (words.length == "4" && words[3] != "") {
            if (words[3] == "instruction") {
                setPage("instruction");
            } else if (words[3] == "landing") {
                setPage("landing");
            } else if (words[3] == "dashboard") {
                setPage("dashboard");
            } else if (words[3] == "agentpage") {
                setPage("agentpage");
            } else if (words[3] == "aitags") {
                setPage("aitags");
            } else if (words[3] == "auditlogs") {
                setPage("auditlogs");
            } else if (words[3] == "auctions") {
                setPage("polonexauctionsall");
            } else if (words[3] == "publishrequest") {
                setPage("publishrequest");
            } else if (KNOWN_PAGES.has(words[3])) {
                setPage(words[3]);
            } else {
                setId(words[3]);
                setPage("viewone");
            }
        } else if (words.length == "5" && words[3] == "auctions") {
            setId(words[4]);
            setPage("polonexauctionsone");
        } else if (words.length == "5" && (words[3] == "agentpage" || words[3] == "userpage")) {
            setId(words[4]);
            setPage("agentpageone");
        } else if (words.length == "6" && words[4] == "objects" && words[5] != "") {
            setId(words[5]);
            setPage("registerobjectone");
        } else if (words.length == "6" && words[4] == "asset" && words[5] != "") {
            setId(words[5]);
            setPage("assetone");
        } else if (words.length == "6" && words[4] == "announcement" && words[5] != "") {
            setId(words[5]);
            setPage("announcementone");
        } else if (words.length == "6" && words[4] == "improvements_announcements" && words[5] != "") {
            setId(words[5]);
            setPage("improvementsannouncementone");
        } else if (words.length == "6" && words[4] == "compensation_announcements" && words[5] != "") {
            setId(words[5]);
            setPage("compensationannouncementone");
        } else if (words.length == "6" && words[4] == "sanctioned" && words[5] != "") {
            setId(words[5]);
            setPage("sanctionedone");
        } else if (words.length == "6" && words[4] == "redemption" && words[5] != "") {
            setId(words[5]);
            setPage("redemptionone");
        } else if (words.length == "6" && words[4] == "execution" && words[5] != "") {
            setId(words[5]);
            setPage("executionone");
        } else if (words.length == "6" && words[4] == "assetlarge" && words[5] != "") {
            setId(words[5]);
            setPage("assetlargeone");
        } else if (words.length == "6" && words[4] == "announcementlarge" && words[5] != "") {
            setId(words[5]);
            setPage("announcementlargeone");
        } else if (words.length == "6" && words[4] == "redemptionlarge" && words[5] != "") {
            setId(words[5]);
            setPage("redemptionlargeone");
        } else if (words.length == "6" && words[4] == "executionlarge" && words[5] != "") {
            setId(words[5]);
            setPage("executionlargeone");
        } else if (words.length == "5" && words[4] == "objects") {
            setPage("register");
        } else if (words.length == "6" && words[4] == "requests" && words[5] != "") {
            setId(words[5]);
            setPage("leaserequestone");
        } else if (words.length == "5" && words[4] == "requests") {
            setPage("leaserequest");
        } else if (words.length == "6" && words[4] == "actions" && words[5] != "") {
            setId(words[5]);
            setPage("leaseactionone");
        } else if (words.length == "5" && words[4] == "actions") {
            setPage("leaseaction");
        } else if (words.length == "8" && words[6] == "contracts" && words[5] != "" && words[7] != "") {
            setId(words[5]);
            setId2(words[7]);
            setPage("leasecontractone");
        } else if (words.length == "2" && words[0] == "") {
            setPage("landing");
            //var element = document.getElementById("mainnavbar");
            //element.parentNode.removeChild(element);
        } else {
            //setPage("leaseactionform");
            //setPage("layout");
            setPage("landing");
            //setPage("form_LPLease");
            //setPage("workgroups");
        }

        if (!words[1] && hash == "") {
            window.location.hash = "#main";
        }

        if (window.ISLAND == "yes") {
            setPage("landing");
        }
    }, [urlchange]);

    React.useEffect(() => {
        console.log("CURENT PAGE " + page);
    }, [page]);

    React.useEffect(() => {
        console.log("hash change to " + hash);
        switch (hash.split("?")[0]) {
            case "#oldmain":
                setPage("oldlanding");
                break;
            case "#newmain":
                setPage("newlanding");
                break;
            case "#diyauserreg":
                setPage("diyauserreg");
                break;
            case "#search":
                setPage("newlanding");
                break;
            case "#drafts":
                setPage("drafts");
                break;
            case "#main":
                setPage("landing");
                break;
        }
    }, [hash]);

    return (
        <ThemeProvider theme={theme}>
            <ErrorBoundary>
                <Suspense
                    fallback={
                        <div style={{ padding: "80px 0", textAlign: "center", color: "#666" }}>
                            Завантаження…
                        </div>
                    }
                >
                <Loader open={openloader} />
                {page != "diyauserreg" ? <MainMenu config={config} setPage={setPage} /> : ""}
                {/*<div
                    style={{
                        textAlign: "right",
                        position: "absolute",
                        right: "0.5em",
                        top: "4em",
                    }}
                >
                    {config.PROUSERROLE != "guest" && page != "landing" && page != "notreact" ? (
                        <UserMsgsMenu config={config} />
                    ) : (
                        <div></div>
                    )}
                </div>*/}
                {
                    //<Menu isGuest={isGuest} setIsGuest={setIsGuest} setPage={setPage} />
                }
                {(page == "signup" && <SignUp setPage={setPage} />) ||
                    (page == "signup2" && <SignUp2 isGuest={isGuest} setIsGuest={setIsGuest} setPage={setPage} />) ||
                    (page == "signup3" && <SignUp3 isGuest={isGuest} setIsGuest={setIsGuest} setPage={setPage} />) ||
                    (page == "signup4" && <SignUp4 isGuest={isGuest} setIsGuest={setIsGuest} setPage={setPage} />) ||
                    (page == "signup5" && <SignUp5 isGuest={isGuest} setIsGuest={setIsGuest} setPage={setPage} />) ||
                    (page == "signup6" && <SignUp6 isGuest={isGuest} setIsGuest={setIsGuest} setPage={setPage} />) ||
                    (page == "signin" && <SignIn setPage={setPage} />) ||
                    (page == "signre" && <SignRe setPage={setPage} />) ||
                    (page == "signremsg" && <SignReMsg setPage={setPage} />) ||
                    (page == "changepass" && <ChangePass setPage={setPage} />) ||
                    (page == "changepassmsg" && <ChangePassMsg setPage={setPage} />) ||
                    (page == "emailconfirm" && <EmailConfirm setPage={setPage} />) ||
                    //(page == "layout" && <Layout config={config} setPage={setPage} setOpenLoader={setOpenLoader} />) ||
                    (page == "favor" && <Favor setPage={setPage} />) ||
                    (page == "myauctions" && <MyAuctions setPage={setPage} />) ||
                    (page == "profile" && <Profile setPage={setPage} />) ||
                    (page == "wallet" && <Wallet setPage={setPage} />) ||
                    (page == "help" && <Help setPage={setPage} />) ||
                    (page == "tariffs" && <Tariffs setPage={setPage} />) ||
                    (page == "publishrequest" && (
                        <Publishrequests setPage={setPage} config={config} setDataForEdit={setDataForEdit} />
                    )) ||
                    (page == "aitags" && (
                        <AITags config={config} />
                    )) ||
                    (page == "auditlogs" && (
                        <AuditLogs config={config} />
                    )) ||
                    (page == "polonexauctionsall" && (
                        <AdminAuctionList config={config} setPage={setPage} />
                    )) ||
                    (page == "polonexauctionscreate" && (
                        <AdminAuctionForm config={config} setPage={setPage} />
                    )) ||
                    (page == "polonexauctionsone" && (
                        <AdminAuctionOne config={config} setPage={setPage} id={id} />
                    )) ||
                    (page == "drafts" && (
                        <Drafts setDraftId={setDraftId} setPage={setPage} config={config} setDataForEdit={setDataForEdit} />
                    )) ||
                    (page == "workgroups" && (
                        <Workgroups setDraftId={setDraftId} setPage={setPage} config={config} setDataForEdit={setDataForEdit} />
                    )) ||
                    (page == "bids" && <Bids setPage={setPage} config={config} />) ||
                    (page == "uzautousers" && <UzAutoUsers setPage={setPage} config={config} />) ||
                    (page == "recomendations" && <Recomendations setPage={setPage} config={config} />) ||
                    (page == "usersrecomendations" && <UsersRecomendations setPage={setPage} config={config} />) ||
                    (page == "sysmsgs" && <Sysmsgs setPage={setPage} config={config} />) ||
                    (page == "register" && (
                        <Register setDraftId={setDraftId} setPage={setPage} config={config} setDataForEdit={setDataForEdit} />
                    )) ||
                    (page == "leaserequest" && (
                        <LeaseRequest
                            objectid={objectid}
                            setDraftId={setDraftId}
                            setPage={setPage}
                            config={config}
                            setDataForEdit={setDataForEdit}
                        />
                    )) ||
                    (page == "leaseaction" && (
                        <LeaseAction
                            objectid={objectid}
                            setDraftId={setDraftId}
                            setPage={setPage}
                            config={config}
                            setDataForEdit={setDataForEdit}
                        />
                    )) ||
                    (page == "leasecontracts" && (
                        <LeaseContracts setDraftId={setDraftId} setPage={setPage} config={config} setDataForEdit={setDataForEdit} />
                    )) ||
                    (page == "assets" && (
                        <Assets setDraftId={setDraftId} setPage={setPage} config={config} setDataForEdit={setDataForEdit} />
                    )) ||
                    (page == "announcements" && (
                        <Announcement setDraftId={setDraftId} setPage={setPage} config={config} setDataForEdit={setDataForEdit} />
                    )) ||
                    (page == "improvementsannouncements" && (
                        <ImprovementsAnnouncement
                            setDraftId={setDraftId}
                            setPage={setPage}
                            config={config}
                            setDataForEdit={setDataForEdit}
                        />
                    )) ||
                    (page == "compensationannouncements" && (
                        <CompensationAnnouncement
                            setDraftId={setDraftId}
                            setPage={setPage}
                            config={config}
                            setDataForEdit={setDataForEdit}
                        />
                    )) ||
                    (page == "redemption" && (
                        <Redemption setDraftId={setDraftId} setPage={setPage} config={config} setDataForEdit={setDataForEdit} />
                    )) ||
                    (page == "execution" && (
                        <Execution setDraftId={setDraftId} setPage={setPage} config={config} setDataForEdit={setDataForEdit} />
                    )) ||
                    (page == "assetsLarge" && (
                        <AssetsLarge setDraftId={setDraftId} setPage={setPage} config={config} setDataForEdit={setDataForEdit} />
                    )) ||
                    (page == "announcementsLarge" && (
                        <AnnouncementLarge setDraftId={setDraftId} setPage={setPage} config={config} setDataForEdit={setDataForEdit} />
                    )) ||
                    (page == "redemptionLarge" && (
                        <RedemptionLarge setDraftId={setDraftId} setPage={setPage} config={config} setDataForEdit={setDataForEdit} />
                    )) ||
                    (page == "executionLarge" && (
                        <ExecutionLarge setDraftId={setDraftId} setPage={setPage} config={config} setDataForEdit={setDataForEdit} />
                    )) ||
                    (page == "form_uz" && (
                        <AuctionFormUz
                            setOpenLoader={setOpenLoader}
                            draftid={draftid}
                            dataforedit={dataforedit}
                            setPage={setPage}
                            config={config}
                            id={id}
                        />
                    )) ||
                    (page == "form_uz_dutch" && (
                        <AuctionFormUzDutch
                            setOpenLoader={setOpenLoader}
                            draftid={draftid}
                            dataforedit={dataforedit}
                            setPage={setPage}
                            config={config}
                            id={id}
                        />
                    )) ||
                    (page == "form_timber" && (
                        <AuctionFormTimber
                            setOpenLoader={setOpenLoader}
                            draftid={draftid}
                            dataforedit={dataforedit}
                            setPage={setPage}
                            config={config}
                            id={id}
                        />
                    )) ||
                    (page == "form_timber_multiawards" && (
                        <AuctionFormTimberMulti
                            setOpenLoader={setOpenLoader}
                            draftid={draftid}
                            dataforedit={dataforedit}
                            setPage={setPage}
                            config={config}
                            id={id}
                        />
                    )) ||
                    (page == "form_landRental" && (
                        <AuctionFormLandRental
                            setOpenLoader={setOpenLoader}
                            draftid={draftid}
                            dataforedit={dataforedit}
                            setPage={setPage}
                            config={config}
                            id={id}
                        />
                    )) ||
                    (page == "form_landArrested" && (
                        <AuctionFormLandArrested
                            setOpenLoader={setOpenLoader}
                            draftid={draftid}
                            dataforedit={dataforedit}
                            setPage={setPage}
                            config={config}
                            id={id}
                        />
                    )) ||
                    (page == "form_landArrestedWA" && (
                        <AuctionFormLandArrestedWA
                            setOpenLoader={setOpenLoader}
                            draftid={draftid}
                            dataforedit={dataforedit}
                            setPage={setPage}
                            config={config}
                            id={id}
                        />
                    )) ||
                    (page == "form_landArrestedPriority" && (
                        <AuctionFormLandArrestedPriority
                            setOpenLoader={setOpenLoader}
                            draftid={draftid}
                            dataforedit={dataforedit}
                            setPage={setPage}
                            config={config}
                            id={id}
                        />
                    )) ||
                    (page == "form_landSell" && (
                        <AuctionFormLandSell
                            setOpenLoader={setOpenLoader}
                            draftid={draftid}
                            dataforedit={dataforedit}
                            setPage={setPage}
                            config={config}
                            id={id}
                        />
                    )) ||
                    (page == "form_landSell_priorityEn" && (
                        <AuctionFormLandSellPriorityEn
                            setOpenLoader={setOpenLoader}
                            draftid={draftid}
                            dataforedit={dataforedit}
                            setPage={setPage}
                            config={config}
                            id={id}
                        />
                    )) ||
                    (page == "form_bankRuptcy_after" && (
                        <AuctionFormBankRuptcyAfter
                            setOpenLoader={setOpenLoader}
                            draftid={draftid}
                            dataforedit={dataforedit}
                            setPage={setPage}
                            config={config}
                            id={id}
                        />
                    )) ||
                    (page == "form_bankRuptcy" && (
                        <AuctionFormBankRuptcy
                            setOpenLoader={setOpenLoader}
                            draftid={draftid}
                            dataforedit={dataforedit}
                            setPage={setPage}
                            config={config}
                            id={id}
                        />
                    )) ||
                    (page == "form_bankRuptcyDutch" && (
                        <AuctionFormBankRuptcyDutch
                            setOpenLoader={setOpenLoader}
                            draftid={draftid}
                            dataforedit={dataforedit}
                            setPage={setPage}
                            config={config}
                            id={id}
                        />
                    )) ||
                    (page == "form_bankRuptcyWA" && (
                        <AuctionFormBankRuptcyWA
                            setOpenLoader={setOpenLoader}
                            draftid={draftid}
                            dataforedit={dataforedit}
                            setPage={setPage}
                            config={config}
                            id={id}
                        />
                    )) ||
                    (page == "form_simpleSellWA" && (
                        <AuctionFormSimpleSellWA
                            setOpenLoader={setOpenLoader}
                            draftid={draftid}
                            dataforedit={dataforedit}
                            setPage={setPage}
                            config={config}
                            id={id}
                        />
                    )) ||
                    (page == "form_APE" && (
                        <AuctionFormAPE
                            setOpenLoader={setOpenLoader}
                            draftid={draftid}
                            dataforedit={dataforedit}
                            setPage={setPage}
                            config={config}
                            id={id}
                        />
                    )) ||
                    (page == "form_APD" && (
                        <AuctionFormAPD
                            setOpenLoader={setOpenLoader}
                            draftid={draftid}
                            dataforedit={dataforedit}
                            setPage={setPage}
                            config={config}
                            id={id}
                        />
                    )) ||
                    (page == "form_SAE" && (
                        <AuctionFormSAE
                            setOpenLoader={setOpenLoader}
                            draftid={draftid}
                            dataforedit={dataforedit}
                            setPage={setPage}
                            config={config}
                            id={id}
                        />
                    )) ||
                    (page == "form_SAD" && (
                        <AuctionFormSAD
                            setOpenLoader={setOpenLoader}
                            draftid={draftid}
                            dataforedit={dataforedit}
                            setPage={setPage}
                            config={config}
                            id={id}
                        />
                    )) ||
                    (page == "form_basicSell" && (
                        <AuctionFormBasicSell
                            setOpenLoader={setOpenLoader}
                            draftid={draftid}
                            dataforedit={dataforedit}
                            setPage={setPage}
                            config={config}
                            id={id}
                        />
                    )) ||
                    (page == "form_basicSellDutch" && (
                        <AuctionFormBasicSellDutch
                            setOpenLoader={setOpenLoader}
                            draftid={draftid}
                            dataforedit={dataforedit}
                            setPage={setPage}
                            config={config}
                            id={id}
                        />
                    )) ||
                    (page == "form_basicSellWA" && (
                        <AuctionFormBasicSellWA
                            setOpenLoader={setOpenLoader}
                            draftid={draftid}
                            dataforedit={dataforedit}
                            setPage={setPage}
                            config={config}
                            id={id}
                        />
                    )) ||
                    (page == "form_NLE" && (
                        <AuctionFormNLE
                            setOpenLoader={setOpenLoader}
                            draftid={draftid}
                            dataforedit={dataforedit}
                            setPage={setPage}
                            config={config}
                            id={id}
                        />
                    )) ||
                    (page == "form_NLD" && (
                        <AuctionFormNLD
                            setOpenLoader={setOpenLoader}
                            draftid={draftid}
                            dataforedit={dataforedit}
                            setPage={setPage}
                            config={config}
                            id={id}
                        />
                    )) ||
                    (page == "form_RLE" && (
                        <AuctionFormRLE
                            setOpenLoader={setOpenLoader}
                            draftid={draftid}
                            dataforedit={dataforedit}
                            setPage={setPage}
                            config={config}
                            id={id}
                        />
                    )) ||
                    (page == "form_RLD" && (
                        <AuctionFormRLD
                            setOpenLoader={setOpenLoader}
                            draftid={draftid}
                            dataforedit={dataforedit}
                            setPage={setPage}
                            config={config}
                            id={id}
                        />
                    )) ||
                    (page == "form_RLP" && (
                        <AuctionFormRLP
                            setOpenLoader={setOpenLoader}
                            draftid={draftid}
                            dataforedit={dataforedit}
                            setPage={setPage}
                            config={config}
                            id={id}
                        />
                    )) ||
                    (page == "form_CLE" && (
                        <AuctionFormCLE
                            setOpenLoader={setOpenLoader}
                            draftid={draftid}
                            dataforedit={dataforedit}
                            setPage={setPage}
                            config={config}
                            id={id}
                        />
                    )) ||
                    (page == "form_CLD" && (
                        <AuctionFormCLD
                            setOpenLoader={setOpenLoader}
                            draftid={draftid}
                            dataforedit={dataforedit}
                            setPage={setPage}
                            config={config}
                            id={id}
                        />
                    )) ||
                    (page == "form_CLP" && (
                        <AuctionFormCLP
                            setOpenLoader={setOpenLoader}
                            draftid={draftid}
                            dataforedit={dataforedit}
                            setPage={setPage}
                            config={config}
                            id={id}
                        />
                    )) ||
                    (page == "form_SPE" && (
                        <AuctionFormSPE
                            setOpenLoader={setOpenLoader}
                            draftid={draftid}
                            dataforedit={dataforedit}
                            setPage={setPage}
                            config={config}
                            id={id}
                        />
                    )) ||
                    (page == "form_LPE" && (
                        <AuctionFormLPE
                            setOpenLoader={setOpenLoader}
                            draftid={draftid}
                            dataforedit={dataforedit}
                            setPage={setPage}
                            config={config}
                            id={id}
                        />
                    )) ||
                    (page == "form_commercialSell" && (
                        <AuctionFormCommercialSell
                            setOpenLoader={setOpenLoader}
                            draftid={draftid}
                            dataforedit={dataforedit}
                            setPage={setPage}
                            config={config}
                            id={id}
                        />
                    )) ||
                    (page == "form_commercialSellDutch" && (
                        <AuctionFormCommercialSellDutch
                            setOpenLoader={setOpenLoader}
                            draftid={draftid}
                            dataforedit={dataforedit}
                            setPage={setPage}
                            config={config}
                            id={id}
                        />
                    )) ||
                    (page == "form_CSP" && (
                        <AuctionFormCSP
                            setOpenLoader={setOpenLoader}
                            draftid={draftid}
                            dataforedit={dataforedit}
                            setPage={setPage}
                            config={config}
                            id={id}
                        />
                    )) ||
                    (page == "form_alienation" && (
                        <AuctionFormAlienation
                            setOpenLoader={setOpenLoader}
                            draftid={draftid}
                            dataforedit={dataforedit}
                            setPage={setPage}
                            config={config}
                            id={id}
                        />
                    )) ||
                    (page == "form_landSell_priorityEnCT" && (
                        <AuctionFormLandSellPriorityEnCT
                            setOpenLoader={setOpenLoader}
                            draftid={draftid}
                            dataforedit={dataforedit}
                            setPage={setPage}
                            config={config}
                            id={id}
                        />
                    )) ||
                    (page == "form_LPLease" && (
                        <AuctionFormLPLease
                            setOpenLoader={setOpenLoader}
                            draftid={draftid}
                            dataforedit={dataforedit}
                            dataforuse={dataforuse}
                            setPage={setPage}
                            config={config}
                            id={id}
                        />
                    )) ||
                    (page == "form_LPLease_dutch" && (
                        <AuctionFormLPLeaseDutch
                            setOpenLoader={setOpenLoader}
                            draftid={draftid}
                            dataforedit={dataforedit}
                            dataforuse={dataforuse}
                            setPage={setPage}
                            config={config}
                            id={id}
                        />
                    )) ||
                    (page == "form_LPLease_priority" && (
                        <AuctionFormLPLeasePriority
                            setOpenLoader={setOpenLoader}
                            draftid={draftid}
                            dataforedit={dataforedit}
                            dataforuse={dataforuse}
                            setPage={setPage}
                            config={config}
                            id={id}
                        />
                    )) ||
                    (page == "form_subsoil" && (
                        <AuctionFormSubsoil
                            setOpenLoader={setOpenLoader}
                            draftid={draftid}
                            dataforedit={dataforedit}
                            setPage={setPage}
                            config={config}
                            id={id}
                        />
                    )) ||
                    (page == "form_subsoil_dutch" && (
                        <AuctionFormSubsoilDutch
                            setOpenLoader={setOpenLoader}
                            draftid={draftid}
                            dataforedit={dataforedit}
                            setPage={setPage}
                            config={config}
                            id={id}
                        />
                    )) ||
                    (page == "registerobjectform" && (
                        <RegisterObjectForm
                            setOpenLoader={setOpenLoader}
                            draftid={draftid}
                            dataforedit={dataforedit}
                            setPage={setPage}
                            config={config}
                            id={id}
                        />
                    )) ||
                    (page == "assetform" && (
                        <AssetsForm
                            setOpenLoader={setOpenLoader}
                            draftid={draftid}
                            dataforedit={dataforedit}
                            setPage={setPage}
                            config={config}
                            id={id}
                        />
                    )) ||
                    (page == "announcementform" && (
                        <AnnouncementForm
                            setOpenLoader={setOpenLoader}
                            draftid={draftid}
                            dataforedit={dataforedit}
                            setPage={setPage}
                            setObjectId={setObjectId}
                            setObjectId2={setObjectId2}
                            objectid={objectid}
                            objectid2={objectid2}
                            config={config}
                            id={id}
                        />
                    )) ||
                    (page == "improvementsform" && (
                        <ImprovementsAnnouncementForm
                            setOpenLoader={setOpenLoader}
                            draftid={draftid}
                            dataforedit={dataforedit}
                            setPage={setPage}
                            setObjectId={setObjectId}
                            setObjectId2={setObjectId2}
                            objectid={objectid}
                            objectid2={objectid2}
                            config={config}
                            id={id}
                        />
                    )) ||
                    (page == "compensationform" && (
                        <CompensationAnnouncementForm
                            setOpenLoader={setOpenLoader}
                            draftid={draftid}
                            dataforedit={dataforedit}
                            setPage={setPage}
                            setObjectId={setObjectId}
                            setObjectId2={setObjectId2}
                            objectid={objectid}
                            objectid2={objectid2}
                            config={config}
                            id={id}
                        />
                    )) ||
                    (page == "form_JSC" && (
                        <SanctionedAuctionChainForm
                            setOpenLoader={setOpenLoader}
                            draftid={draftid}
                            dataforedit={dataforedit}
                            setPage={setPage}
                            setObjectId={setObjectId}
                            setObjectId2={setObjectId2}
                            objectid={objectid}
                            objectid2={objectid2}
                            config={config}
                            id={id}
                        />
                    )) ||
                    (page == "redemptionform" && (
                        <RedemptionForm
                            setOpenLoader={setOpenLoader}
                            draftid={draftid}
                            dataforedit={dataforedit}
                            setPage={setPage}
                            setObjectId={setObjectId}
                            setObjectId2={setObjectId2}
                            objectid={objectid}
                            objectid2={objectid2}
                            config={config}
                            id={id}
                        />
                    )) ||
                    (page == "assetlargeform" && (
                        <AssetsLargeForm
                            setOpenLoader={setOpenLoader}
                            draftid={draftid}
                            dataforedit={dataforedit}
                            setPage={setPage}
                            config={config}
                            id={id}
                        />
                    )) ||
                    (page == "announcementlargeform" && (
                        <AnnouncementLargeForm
                            setOpenLoader={setOpenLoader}
                            draftid={draftid}
                            dataforedit={dataforedit}
                            setPage={setPage}
                            setObjectId={setObjectId}
                            setObjectId2={setObjectId2}
                            objectid={objectid}
                            objectid2={objectid2}
                            config={config}
                            id={id}
                        />
                    )) ||
                    (page == "redemptionlargeform" && (
                        <RedemptionLargeForm
                            setOpenLoader={setOpenLoader}
                            draftid={draftid}
                            dataforedit={dataforedit}
                            setPage={setPage}
                            setObjectId={setObjectId}
                            setObjectId2={setObjectId2}
                            objectid={objectid}
                            objectid2={objectid2}
                            config={config}
                            id={id}
                        />
                    )) ||
                    (page == "selectform" && <AuctionFormSelect setPage={setPage} config={config} />) ||
                    (page == "test" && <Test config={config} />) ||
                    (page == "registerobjectone" && (
                        <RegisterObjectOne
                            setOpenLoader={setOpenLoader}
                            config={config}
                            setPage={setPage}
                            setObjectId={setObjectId}
                            id={id}
                            setDataForEdit={setDataForEdit}
                            setDataForUse={setDataForUse}
                        />
                    )) ||
                    (page == "executionone" && (
                        <ExecutionOne
                            setOpenLoader={setOpenLoader}
                            config={config}
                            setPage={setPage}
                            setObjectId={setObjectId}
                            setObjectId2={setObjectId2}
                            id={id}
                            setDataForEdit={setDataForEdit}
                            setDataForUse={setDataForUse}
                        />
                    )) ||
                    (page == "assetone" && (
                        <AssetsOne
                            setOpenLoader={setOpenLoader}
                            config={config}
                            setPage={setPage}
                            setObjectId={setObjectId}
                            setObjectId2={setObjectId2}
                            id={id}
                            setDataForEdit={setDataForEdit}
                            setDataForUse={setDataForUse}
                        />
                    )) ||
                    (page == "announcementone" && (
                        <AnnouncementOne
                            setOpenLoader={setOpenLoader}
                            config={config}
                            setPage={setPage}
                            setObjectId={setObjectId}
                            id={id}
                            setDataForEdit={setDataForEdit}
                            setDataForUse={setDataForUse}
                        />
                    )) ||
                    (page == "improvementsannouncementone" && (
                        <ImprovementsAnnouncementOne
                            setOpenLoader={setOpenLoader}
                            config={config}
                            setPage={setPage}
                            setObjectId={setObjectId}
                            id={id}
                            setDataForEdit={setDataForEdit}
                            setDataForUse={setDataForUse}
                        />
                    )) ||
                    (page == "compensationannouncementone" && (
                        <CompensationAnnouncementOne
                            setOpenLoader={setOpenLoader}
                            config={config}
                            setPage={setPage}
                            setObjectId={setObjectId}
                            id={id}
                            setDataForEdit={setDataForEdit}
                            setDataForUse={setDataForUse}
                        />
                    )) ||
                    (page == "sanctionedone" && (
                        <SanctionedOne
                            setOpenLoader={setOpenLoader}
                            config={config}
                            setPage={setPage}
                            setObjectId={setObjectId}
                            id={id}
                            setDataForEdit={setDataForEdit}
                            setDataForUse={setDataForUse}
                        />
                    )) ||
                    (page == "redemptionone" && (
                        <RedemptionOne
                            setOpenLoader={setOpenLoader}
                            config={config}
                            setPage={setPage}
                            setObjectId={setObjectId}
                            id={id}
                            setDataForEdit={setDataForEdit}
                            setDataForUse={setDataForUse}
                        />
                    )) ||
                    (page == "executionlargeone" && (
                        <ExecutionLargeOne
                            setOpenLoader={setOpenLoader}
                            config={config}
                            setPage={setPage}
                            setObjectId={setObjectId}
                            setObjectId2={setObjectId2}
                            id={id}
                            setDataForEdit={setDataForEdit}
                            setDataForUse={setDataForUse}
                        />
                    )) ||
                    (page == "assetlargeone" && (
                        <AssetsLargeOne
                            setOpenLoader={setOpenLoader}
                            config={config}
                            setPage={setPage}
                            setObjectId={setObjectId}
                            setObjectId2={setObjectId2}
                            id={id}
                            setDataForEdit={setDataForEdit}
                            setDataForUse={setDataForUse}
                        />
                    )) ||
                    (page == "announcementlargeone" && (
                        <AnnouncementLargeOne
                            setOpenLoader={setOpenLoader}
                            config={config}
                            setPage={setPage}
                            setObjectId={setObjectId}
                            id={id}
                            setDataForEdit={setDataForEdit}
                            setDataForUse={setDataForUse}
                        />
                    )) ||
                    (page == "redemptionlargeone" && (
                        <RedemptionLargeOne
                            setOpenLoader={setOpenLoader}
                            config={config}
                            setPage={setPage}
                            setObjectId={setObjectId}
                            id={id}
                            setDataForEdit={setDataForEdit}
                            setDataForUse={setDataForUse}
                        />
                    )) ||
                    (page == "leasecontractone" && (
                        <LeaseContractsOne
                            setOpenLoader={setOpenLoader}
                            config={config}
                            setPage={setPage}
                            setObjectId={setObjectId}
                            id={id}
                            id2={id2}
                            setDataForEdit={setDataForEdit}
                        />
                    )) ||
                    (page == "leaserequestone" && (
                        <LeaseRequestOne
                            setOpenLoader={setOpenLoader}
                            config={config}
                            setPage={setPage}
                            id={id}
                            setDataForEdit={setDataForEdit}
                            objectid={objectid}
                            setObjectId={setObjectId}
                        />
                    )) ||
                    (page == "leaserequestform" && (
                        <LeaseRequestForm
                            setOpenLoader={setOpenLoader}
                            draftid={draftid}
                            dataforedit={dataforedit}
                            setPage={setPage}
                            config={config}
                            objectid={objectid}
                            id={id}
                        />
                    )) ||
                    (page == "leaseactionform" && (
                        <LeaseActionForm
                            setOpenLoader={setOpenLoader}
                            draftid={draftid}
                            dataforedit={dataforedit}
                            setPage={setPage}
                            config={config}
                            objectid={objectid}
                            id={id}
                        />
                    )) ||
                    (page == "leasecontractsform" && (
                        <LeaseContractsForm
                            setOpenLoader={setOpenLoader}
                            draftid={draftid}
                            dataforedit={dataforedit}
                            setPage={setPage}
                            config={config}
                            objectid={objectid}
                            id={id}
                        />
                    )) ||
                    (page == "leaseactionone" && (
                        <LeaseActionOne
                            setOpenLoader={setOpenLoader}
                            config={config}
                            setPage={setPage}
                            id={id}
                            setDataForEdit={setDataForEdit}
                            objectid={objectid}
                        />
                    )) ||
                    //(page == "landing" && <Landing config={config} setOpenLoader={setOpenLoader} setPage={setPage} />) ||
                    (page == "oldlanding" && <Landing config={config} setOpenLoader={setOpenLoader} setPage={setPage} />) ||
                    (page == "landing" && <NewLanding config={config} setOpenLoader={setOpenLoader} setPage={setPage} />) ||
                    (page == "newlanding" && <NewLanding config={config} setOpenLoader={setOpenLoader} setPage={setPage} />) ||
                    (page == "diyauserreg" && <DiyaUserReg config={config} setOpenLoader={setOpenLoader} setPage={setPage} />) ||
                    (page == "notreact" && <NotReact config={config} setOpenLoader={setOpenLoader} />) ||
                    (page == "cdb2" && <Cdb2 config={config} setOpenLoader={setOpenLoader} setPage={setPage} />) ||
                    (page == "dashboard" && <Dashboard config={config} />) ||
                    (page == "agentpage" && <AgentPage config={config} />) ||
                    (page == "agentpageone" && <AgentPageOne config={config} id={id} />) ||
                    (page == "instruction" && <Instruction />) ||
                    (page == "viewone" && (
                        <ViewOne setOpenLoader={setOpenLoader} config={config} setPage={setPage} id={id} setDataForEdit={setDataForEdit} />
                    ))}
                {page != "notreact" && page != "diyauserreg" ? <Footer isMobile={isMobile} /> : ""}
                </Suspense>
            </ErrorBoundary>
        </ThemeProvider>
    );
}
