/** La majorité des icônes viennent du site https://iconsvg.xyz/  */
export class SvgUtilities {
  // eslint-disable-next-line complexity
  static getIcon(name: string): string {
    let svgHtml;
    switch (name) {
      case 'cross':
        svgHtml = getCrossIcon();
        break;
      case 'check':
        svgHtml = getCheckCircleIcon();
        break;
      case 'logo':
      case 'checkSquare':
        svgHtml = getCheckSquareIcon();
        break;
      case 'circle':
        svgHtml = getCircleIcon();
        break;
      case 'plus':
        svgHtml = getPlusIcon();
        break;
      case 'arrowDownPlus':
        svgHtml = getArrowDownPlusIcon();
        break;
      case 'list':
        svgHtml = getListIcon();
        break;
      case 'listPlus':
        svgHtml = getListPlusIcon();
        break;
      case 'listArrowDown':
        svgHtml = getListArrowDownIcon();
        break;
      case 'listItemArrowDown':
        svgHtml = getListItemArrowDownIcon();
        break;
      case 'chevronDown':
        svgHtml = getChevronDownIcon();
        break;
      case 'burger':
        svgHtml = getBurgerIcon();
        break;
      case 'move':
        svgHtml = getMoveIcon();
        break;
      case 'eye':
        svgHtml = getEyeIcon();
        break;
      case 'settings':
        svgHtml = getSettingsIcon();
        break;
      case 'reorder':
        svgHtml = getReorderIcon();
        break;
      case 'node':
        svgHtml = getNodeIcon();
        break;
      case 'pencil':
        svgHtml = getPencilIcon();
        break;
      case 'bell':
        svgHtml = getBellIcon();
        break;
      case 'trash':
        svgHtml = getTrashIcon();
        break;
      case 'refresh':
        svgHtml = getRefreshIcon();
        break;
      case 'undo':
        svgHtml = getUndoIcon();
        break;
      case 'upload':
        svgHtml = getUploadIcon();
        break;
      case 'download':
        svgHtml = getDownloadIcon();
        break;
      case 'save':
        svgHtml = getSaveIcon();
        break;
      case 'saveAs':
        svgHtml = getSaveAsIcon();
        break;
      case 'info':
        svgHtml = getInfoIcon();
        break;
      case 'message':
        svgHtml = getMessageIcon();
        break;
      case 'folder':
        svgHtml = getFolderIcon();
        break;
      case 'layout1':
        svgHtml = getLayout1();
        break;
      case 'layout2':
        svgHtml = getLayout2();
        break;
      case 'layout3':
        svgHtml = getLayout3();
        break;
      case 'layout4':
        svgHtml = getLayout4();
        break;
      case 'layout5':
        svgHtml = getLayout5();
        break;
      case 'layout6':
        svgHtml = getLayout6();
        break;
      case 'layout7':
        svgHtml = getLayout7();
        break;
      default:
        break;
    }
    return svgHtml ? svgHtml : name;
  }
}
/** croix */
function getCrossIcon() {
  return String.raw`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <line x1="17" y1="7" x2="7" y2="17"></line>
    <line x1="7" y1="7" x2="17" y2="17"></line>
  </svg>`;
}
function getCheckCircleIcon() {
  return String.raw`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
    <polyline points="22 4 12 14.01 9 11.01"></polyline>
  </svg>`;
}
function getCheckSquareIcon() {
  return String.raw`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <polyline points="9 11 12 14 22 4"></polyline>
    <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path> 
  </svg>`;
}
function getCircleIcon() {
  return String.raw`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
  </svg>`;
}
/** plus */
function getPlusIcon() {
  return String.raw`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <line x1="12" y1="6" x2="12" y2="18"></line>
    <line x1="6" y1="12" x2="18" y2="12"></line>
  </svg>`;
}
/** burger */
function getBurgerIcon() {
  return String.raw`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <line x1="6" y1="6" x2="18" y2="6"></line>
    <line x1="6" y1="12" x2="18" y2="12"></line>
    <line x1="6" y1="18" x2="18" y2="18"></line>
  </svg>`;
}
/** 2 * 3 points verticaux représentant un icon de drag and drop d'une liste */
function getReorderIcon() {
  return String.raw`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="8" cy="12" r="1"></circle>
    <circle cx="8" cy="6" r="1"></circle>
    <circle cx="8" cy="18" r="1"></circle>
    <circle cx="16" cy="12" r="1"></circle>
    <circle cx="16" cy="6" r="1"></circle>
    <circle cx="16" cy="18" r="1"></circle>
  </svg>`;
}
/** croix de déplacement */
function getMoveIcon() {
  return String.raw`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M5.2 9l-3 3 3 3M9 5.2l3-3 3 3M15 18.9l-3 3-3-3M18.9 9l3 3-3 3M3.3 12h17.4M12 3.2v17.6"/>
  </svg>`;
}
/** indicateur de noeud */
function getNodeIcon() {
  // patch d="M9 18l6-6-6-6" => Démarre à x=9, y=18 (en bas à gauche), se déplace x+6 (vers la droite), y-6 (vers le haut), puis x-6 (vers la gauche), y-6 vers le haut.
  return String.raw`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M9 17l7-5-7-5"/>
  </svg>`;

  // Pour un triangle complet, on peut faire ça  : <polygon points="6 7 18 12 6 17 6 7"></polygon>

  // ou ça : <path d="M9 17l7-5-7-5+0+10"/>
}

/** crayon de passage en mode édition */
function getPencilIcon() {
  return String.raw`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.66V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h5.34"></path><polygon points="18 2 22 6 12 16 8 16 8 12 18 2"></polygon></svg>`;
}

function getBellIcon() {
  return String.raw`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ><path d="M22 17H2a3 3 0 0 0 3-3V9a7 7 0 0 1 14 0v5a3 3 0 0 0 3 3zm-8.27 4a2 2 0 0 1-3.46 0"></path></svg>`;
}

function getTrashIcon() {
  return String.raw`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>`;
}

function getRefreshIcon() {
  return String.raw`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M21.5 2v6h-6M2.5 22v-6h6M2 11.5a10 10 0 0 1 18.8-4.3M22 12.5a10 10 0 0 1-18.8 4.2"/>
  </svg>`;
}

function getUndoIcon() {
  return String.raw`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M9 14 4 9l5-5" />
    <path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11" />
  </svg>`;
}

function getSaveIcon() {
  return String.raw`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path>
    <polyline points="17 21 17 13 7 13 7 21"></polyline>
    <polyline points="7 3 7 8 15 8"></polyline>
  </svg>`;
}

function getSaveAsIcon() {
  return String.raw`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <polyline points="7 3 7 8 15 8"></polyline>
    <polyline points="15 13 7 13 7 21"></polyline>
    <path d="M13 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v3M19 15v6M16 18h6"/>
  </svg>`;
}

function getUploadIcon() {
  return String.raw`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M3 15v4c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2v-4M17 8l-5-5-5 5M12 4.2v10.3"/>
  </svg>`;
}
function getDownloadIcon() {
  return String.raw`<svg xmlns="http://www.w3.org/2000/svg" 
  viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M3 15v4c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2v-4M17 9l-5 5-5-5M12 12.8V2.5"/>
  </svg>`;
}

function getInfoIcon() {
  return String.raw`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="12" y1="16" x2="12" y2="12"></line>
    <line x1="12" y1="8" x2="12.01" y2="8"></line>
  </svg>`;
}

function getMessageIcon() {
  return String.raw`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
  </svg>`;
}

function getFolderIcon() {
  return String.raw`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M11 21H4a2 2 0 0 1-2-2V5c0-1.1.9-2 2-2h5l2 3h9a2 2 0 0 1 2 2v2M19 15v6M16 18h6"/>
  </svg>`;
}
function getArrowDownPlusIcon() {
  return String.raw`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M8 6v11" />
  <path d="M4 13l4 4 4-4" />
  <path d="M14 3M18 21v-6M15 18h6"/>
</svg>`;
}
function getListIcon() {
  return String.raw`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M14 3" />
  <path d="M8 18 L21 18" />
  <line x1="3" y1="12" x2="3.01" y2="12" />
  <line x1="3" y1="18" x2="3.01" y2="18" />
  <line x1="3" y1="6" x2="3.01" y2="6" />
  <line x1="8" y1="12" x2="21" y2="12" />
  <line x1="8" y1="6" x2="21" y2="6" />
</svg>`;
}
function getListPlusIcon() {
  return String.raw`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <line x1="8" y1="6" x2="21" y2="6"></line>
  <line x1="8" y1="12" x2="21" y2="12"></line>
  <line x1="8" y1="18" x2="11" y2="18"></line>
  <line x1="3" y1="6" x2="3.01" y2="6"></line>
  <line x1="3" y1="12" x2="3.01" y2="12"></line>
  <line x1="3" y1="18" x2="3.01" y2="18"></line>
  <path d="M14 3M18 21v-6M15 18h6"/>
</svg>`;
}
function getListArrowDownIcon() {
  return String.raw`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M 15 18.5 L 18.5 22" />
  <path d="M 18.5 22 L 22 18.5" />
  <path d="M14 3" />
  <path d="M18.5 22 L18.5 10.5" />
  <path d="M3 4.5 L3.5 4.5" />
  <path d="M3 9.5 L3.5 9.5" />
  <path d="M3.5 14.5 L3 14.5" />
  <path d="M7.5 14.5 L14 14.5" />
  <path d="M7.5 4.5 L19.5 4.5" />
  <path d="M7.5 9.5 L14 9.5" />
</svg>`;
}
function getListItemArrowDownIcon() {
  return String.raw`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M 15 18.5 L 18.5 22" />
  <path d="M 18.5 22 L 22 18.5" />
  <path d="M14 3" />
  <path d="M18.5 22 L18.5 10.5" />
  <path d="M3 9.5 L3.5 9.5" />
  <path d="M7.5 9.5 L14 9.5" />
</svg>`;
}
function getTextArrowIcon() {
  return String.raw`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M16.5 16 L16.5 21" />
  <path d="M16.5 21 A6.5 6.5 0 0 0 18.5 9.907" />
  <path d="M21.5 21 L16.5 21" />
  <path d="M3 12 L14.5 12" />
  <path d="M3 18 L11 18" />
  <path d="M3 6 L21 6" />
</svg>`;
}
function getChevronDownIcon() {
  return String.raw`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M6 9l6 6 6-6"/>
  </svg>`;
}

function getEyeIcon() {
  return String.raw`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
    <circle cx="12" cy="12" r="3"></circle>
  </svg>`;
}

function getSettingsIcon() {
  return String.raw`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="12" cy="12" r="3"></circle>
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
  </svg>`;
}
function getLayout1() {
  return String.raw`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2"/>
    <path d="M3 9h18M9 21V9"/>
  </svg>`;
}
function getLayout2() {
  return String.raw`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2"/>
    <path d="M3 9h18M15 21V9"/>
  </svg>`;
}
function getLayout3() {
  return String.raw`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2"/>
    <path d="M3 9h18"/>
  </svg>`;
}
function getLayout4() {
  return String.raw`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2"/>
    <path d="M3 15h18"/>
  </svg>`;
}
function getLayout5() {
  return String.raw`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2"/>
    <path d="M9 3v18"/>
  </svg>`;
}
function getLayout6() {
  return String.raw`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2"/>
    <path d="M15 3v18"/>
  </svg>`;
}
function getLayout7() {
  return String.raw`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2"/>
  </svg>`;
}
export default SvgUtilities;
