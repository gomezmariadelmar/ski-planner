/* Photo credits by resort id. Files are photos/<id>.jpg, from Wikimedia Commons and Flickr. */
const PHOTOS = {
  "brandywine": {
    "title": "Added by hand"
  },
  "paoli-peaks": {
    "title": "Added by hand"
  },
  "snow-creek": {
    "title": "Added by hand"
  },
  "alpine-valley-oh": {
    "title": "Added by hand"
  },
  "crested-butte": {
    "by": "Peter from Wellesley",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
    "page": "https://commons.wikimedia.org/wiki/File:Silver_Queen_Chair,_CBMR.jpg",
    "title": "Silver Queen Chair, CBMR.jpg"
  },
  "keystone": {
    "by": "Rudi Riet from Washington, DC, United States",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
    "page": "https://commons.wikimedia.org/wiki/File:Keystone_Peak(Mountain).jpg",
    "title": "Keystone Peak(Mountain).jpg"
  },
  "mount-snow": {
    "by": "Mount Snow",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "page": "https://commons.wikimedia.org/wiki/File:MountSnowWinter.jpg",
    "title": "MountSnowWinter.jpg"
  },
  "okemo": {
    "by": "Henry P. Gray",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "page": "https://commons.wikimedia.org/wiki/File:Okemo,_peak_-_panoramio.jpg",
    "title": "Okemo, peak - panoramio.jpg"
  },
  "park-city": {
    "by": "Rudi Riet from Washington, DC, United States",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
    "page": "https://commons.wikimedia.org/wiki/File:Eagle_Race_Arena_at_Park_City_Resort.jpg",
    "title": "Eagle Race Arena at Park City Resort.jpg"
  },
  "whistler-blackcomb": {
    "by": "Murray Foubister",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
    "page": "https://commons.wikimedia.org/wiki/File:2010-4_Whistler-Blackcomb_day_trip_(16127495416).jpg",
    "title": "2010-4 Whistler-Blackcomb day trip (16127495416).jpg"
  },
  "afton-alps": {
    "by": "Collin Knopp-Schwyn",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
    "page": "https://commons.wikimedia.org/wiki/File:Afton_Alps,_January_2014,_chairlift.jpg",
    "title": "Afton Alps, January 2014, chairlift.jpg"
  },
  "hakuba-valley": {
    "by": "Ski Mania",
    "license": "Public domain",
    "licenseUrl": "",
    "page": "https://commons.wikimedia.org/wiki/File:Hakuba_Happo-one_Winter_Resort.JPG",
    "title": "Hakuba Happo-one Winter Resort.JPG"
  },
  "whitetail-resort": {
    "by": "G. Edward Johnson",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
    "page": "https://commons.wikimedia.org/wiki/File:Whitetail_base_area_PA_2026-01-21_12-53-54_1.jpg",
    "title": "Whitetail base area PA 2026-01-21 12-53-54 1.jpg"
  },
  "andermatt-sedrun-disentis": {
    "by": "Sas1998",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "page": "https://commons.wikimedia.org/wiki/File:Gemsstock_10.JPG",
    "title": "Gemsstock 10.JPG"
  },
  "beaver-creek": {
    "by": "Rudi Riet from Washington, DC, United States",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
    "page": "https://commons.wikimedia.org/wiki/File:Birds_of_Prey_(ski_course),_Beaver_Creek.jpg",
    "title": "Birds of Prey (ski course), Beaver Creek.jpg"
  },
  "breckenridge": {
    "by": "Ahodges7",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "page": "https://commons.wikimedia.org/wiki/File:Breckenridge_Ski_Area_from_Dercum_Mountain,_Keystone_Ski_Area.jpg",
    "title": "Breckenridge Ski Area from Dercum Mountain, Keystone Ski Area.jpg"
  },
  "crans-montana": {
    "by": "Paolo Gamba from Paris, France",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
    "page": "https://commons.wikimedia.org/wiki/File:Crans_Montana_(49349425743).jpg",
    "title": "Crans Montana (49349425743).jpg"
  },
  "heavenly": {
    "by": "FASTILY",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "page": "https://commons.wikimedia.org/wiki/File:Heavenly_Mountain_Resort_10_2019-02-26.jpg",
    "title": "Heavenly Mountain Resort 10 2019-02-26.jpg"
  },
  "hunter-mountain": {
    "by": "Daniel Nugent",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
    "page": "https://commons.wikimedia.org/wiki/File:Hunter_(360270812).jpg",
    "title": "Hunter (360270812).jpg"
  },
  "laurel-mountain": {
    "by": "LValleyGirl26",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "page": "https://commons.wikimedia.org/wiki/File:Laurel_Mountain_Views.jpg",
    "title": "Laurel Mountain Views.jpg"
  },
  "liberty-mountain": {
    "by": "LibertyMtn",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "page": "https://commons.wikimedia.org/wiki/File:Liberty_Mountain_Resort.jpg",
    "title": "Liberty Mountain Resort.jpg"
  },
  "mad-river-mountain": {
    "by": "Nyttend",
    "license": "Public domain",
    "licenseUrl": "",
    "page": "https://commons.wikimedia.org/wiki/File:Mad_River_Mountain_and_Valley_Hi.jpg",
    "title": "Mad River Mountain and Valley Hi.jpg"
  },
  "mt-brighton": {
    "by": "Codepro at English Wikipedia",
    "license": "CC BY-SA 2.5",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5",
    "page": "https://commons.wikimedia.org/wiki/File:Mt._Brighton_Ski_Hill.jpg",
    "title": "Mt. Brighton Ski Hill.jpg"
  },
  "mount-sunapee": {
    "by": "User:Josephbrophy",
    "license": "Public domain",
    "licenseUrl": "",
    "page": "https://commons.wikimedia.org/wiki/File:MountSunapeefromLake.jpg",
    "title": "MountSunapeefromLake.jpg"
  },
  "northstar": {
    "by": "Fastily",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "page": "https://commons.wikimedia.org/wiki/File:Northstar_California_2_2024-01-10.jpg",
    "title": "Northstar California 2 2024-01-10.jpg"
  },
  "roundtop-mountain": {
    "by": "Andrew Bossi",
    "license": "CC BY-SA 2.5",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5",
    "page": "https://commons.wikimedia.org/wiki/File:2008_03_02_-_Ski_Roundtop_1.JPG",
    "title": "2008 03 02 - Ski Roundtop 1.JPG"
  },
  "rusutsu-resort": {
    "by": "E-190",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "http://creativecommons.org/licenses/by-sa/3.0/",
    "page": "https://commons.wikimedia.org/wiki/File:Rusutsu_WestMt(200703).jpg",
    "title": "Rusutsu WestMt(200703).jpg"
  },
  "seven-springs": {
    "by": "Ron Shawley",
    "license": "CC BY 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
    "page": "https://commons.wikimedia.org/wiki/File:7_Springs_Resort_-_panoramio_(2).jpg",
    "title": "7 Springs Resort - panoramio (2).jpg"
  },
  "stowe": {
    "by": "Vermont",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "page": "https://commons.wikimedia.org/wiki/File:Stowe_VT_Moguls_2021.jpg",
    "title": "Stowe VT Moguls 2021.jpg"
  },
  "vail": {
    "by": "Zach Dischner",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
    "page": "https://commons.wikimedia.org/wiki/File:Heaven_on_Earth_(4269883991).jpg",
    "title": "Heaven on Earth (4269883991).jpg"
  },
  "wilmot-mountain": {
    "by": "Rickdrew at English Wikipedia",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "http://creativecommons.org/licenses/by-sa/3.0/",
    "page": "https://commons.wikimedia.org/wiki/File:Wilmot-mid-hill.jpg",
    "title": "Wilmot-mid-hill.jpg"
  },
  "attitash-mountain-resort": {
    "by": "Attitashmountain",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "page": "https://commons.wikimedia.org/wiki/File:Attitash_aerial.jpg",
    "title": "Attitash aerial.jpg"
  },
  "kirkwood": {
    "by": "glenngould",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
    "page": "https://commons.wikimedia.org/wiki/File:Snowboarder_and_skier_from_a_ski_lift,_Kirkwood,_California,_2009.jpeg",
    "title": "Snowboarder and skier from a ski lift, Kirkwood, California, 2009.jpeg"
  },
  "stevens-pass": {
    "by": "Buidhe",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "page": "https://commons.wikimedia.org/wiki/File:Stevens_Pass_ski_run.jpg",
    "title": "Stevens Pass ski run.jpg"
  },
  "wildcat-mountain": {
    "by": "Jrclark",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "page": "https://commons.wikimedia.org/wiki/File:Upperwildcat-2006-0409a.jpg",
    "title": "Upperwildcat-2006-0409a.jpg"
  },
  "crotched-mountain": {
    "by": "User:Magicpiano",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "page": "https://commons.wikimedia.org/wiki/File:Crotched_Mountain,_New_Hampshire.jpg",
    "title": "Crotched Mountain, New Hampshire.jpg"
  },
  "verbier-4-vallees": {
    "by": "TRAILSOURCE.COM",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "page": "https://www.flickr.com/photos/69742158@N00/5401838222",
    "title": "Verbier Ski Resort, Les 4 Vallees, Switzerland"
  },
  "boston-mills": {
    "by": "Tim Evanson",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/",
    "page": "https://www.flickr.com/photos/23165290@N00/26420048822",
    "title": "Boston Mills ski area - Cuyahoga Valley National Park"
  },
  "hidden-valley-mo": {
    "by": "Paul Sableman",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
    "page": "https://commons.wikimedia.org/w/index.php?curid=31198774",
    "title": "Hidden Valley Ski MO 5.jpg"
  },
  "big-boulder": {
    "by": "Divik",
    "license": "CC BY-ND 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-nd/2.0/",
    "page": "https://www.flickr.com/photos/26557761@N00/82499345",
    "title": "Big Boulder Ski Resort, Poconos PA."
  },
  "hidden-valley-pa": {
    "by": "osiristhe",
    "license": "CC BY-ND 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-nd/2.0/",
    "page": "https://www.flickr.com/photos/99658898@N00/6281455403",
    "title": "Sleeping Ski Lifts"
  },
  "jack-frost": {
    "by": "Rhys A.",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "page": "https://www.flickr.com/photos/51867225@N08/5334529366",
    "title": "Skiing @ Jack Frost Mountain in the Poconos:"
  }
};
