const svg = document.getElementById('network-container');
const graphLayer = document.getElementById('graph-layer');
const nodeInfoInput = document.getElementById('node-info');
const connectBtn = document.getElementById('connect-btn');
const renameBtn = document.getElementById('rename-btn');
const clearBtn = document.getElementById('clear-btn');
const fitBtn = document.getElementById('fit-btn');
const undoBtn = document.getElementById('undo-btn');
const redoBtn = document.getElementById('redo-btn');
const toggleModeBtn = document.getElementById('toggle-mode-btn');

const infoPopup = document.getElementById('info-popup');
const popupName = document.getElementById('popup-name');
const popupInfo = document.getElementById('popup-info');
const closePopupBtn = document.getElementById('close-popup-btn');

const palette = document.getElementById('node-palette');
const paletteToggle = document.getElementById('palette-toggle');
const recolourBorderBoxBtn = document.getElementById('recolourBorderBox-btn');

let isResizing = false;
let resizingNode = null;
let resizeStartSize = 0;
let resizeStartCoords = { x: 0, y: 0 };

const NODE_TYPES = {
    email: { shape: 'image', color: '#000000', defaultColor: '#000000', defaultSize: 3 , imagePath: 'static_pages/casualty/images/email.png' },
    company: { shape: 'image', color: '#17a2b8', defaultColor: '#17a2b8', defaultSize: 3 , imagePath: 'static_pages/casualty/images/company.png' },
    telephone: { shape: 'image', color: 'red', defaultColor: 'red', defaultSize: 3, imagePath: 'static_pages/casualty/images/telephone.png' },
    person: { shape: 'image', color: '#28a745', defaultColor: '#28a745', defaultSize: 3, imagePath: 'static_pages/casualty/images/person.png' },
    location: { shape: 'image', color: '#ffc107', defaultColor: '#ffc107', defaultSize: 3, imagePath: 'static_pages/casualty/images/location.png' },
    address: { shape: 'image', color: '#6f42c1', defaultColor: '#6f42c1', defaultSize: 3, imagePath: 'static_pages/casualty/images/address.png' },
    company: { shape: 'image', color: '#829E8F', defaultColor: '#829E8F', defaultSize: 3, imagePath: 'static_pages/casualty/images/company.png' },
    policy: { shape: 'image', color: '#2a2534', defaultColor: '#2a2534', defaultSize: 3, imagePath: 'static_pages/casualty/images/policy.png' },
    car: { shape: 'image', color: '#2a2534', defaultColor: '#2a2534', defaultSize: 3, imagePath: '/images/car_both.png' },
    motorBike: { shape: 'image', color: '#2a2534', defaultColor: '#2a2534', defaultSize: 3, imagePath: 'static_pages/casualty/images/motor_bike.png' },
    entity: { shape: 'entity', color: '#FFFFFF', defaultColor: '#FFFFFF', defaultSize: 4, borderColor: '#000000' }, // Changed from #FF6B35 to #000000
    borderBox: { shape: 'borderBox', color: 'transparent', defaultColor: 'transparent', defaultSize: 4 },
    default: { shape: 'circle', color: '#829E8F', defaultColor: '#829E8F', defaultSize: 3 },
    connector: { shape: 'circle', color: 'white', defaultColor: 'white', defaultSize: 1 },
    key_person: { shape: 'image', color: '#28a745', defaultColor: '#28a745', defaultSize: 3, imagePath: 'static_pages/casualty/images/key_person.png' },
    suv: { shape: 'image', color: '#28a745', defaultColor: '#2a2534', defaultSize: 3, imagePath: 'static_pages/casualty/images/suv.png' },
    van: { shape: 'image', color: '#28a745', defaultColor: '#2a2534', defaultSize: 3, imagePath: 'static_pages/casualty/images/van.png' },
    lorry: { shape: 'image', color: '#28a745', defaultColor: '#2a2534', defaultSize: 3, imagePath: 'static_pages/casualty/images/lorry.png' },
    moped: { shape: 'image', color: '#28a745', defaultColor: '#2a2534', defaultSize: 3, imagePath: 'images/moped_both.png' },
    claim: { shape: 'image', color: '#2a2534', defaultColor: '#2a2534', defaultSize: 3, imagePath: 'static_pages/casualty/images/claim.png' },
    car_amber: { shape: 'image', color: '#2a2534', defaultColor: '#2a2534', defaultSize: 3, imagePath: 'static_pages/casualty/images/car_amber.png' },
    suv_amber: { shape: 'image', color: '#2a2534', defaultColor: '#2a2534', defaultSize: 3, imagePath: 'static_pages/casualty/images/suv_amber.png' },
    moped_amber: { shape: 'image', color: '#2a2534', defaultColor: '#2a2534', defaultSize: 3, imagePath: 'static_pages/casualty/images/moped_amber.png' },
    motorBike_amber: { shape: 'image', color: '#2a2534', defaultColor: '#2a2534', defaultSize: 3, imagePath: 'static_pages/casualty/images/motor_bike_amber.png' },
    van_amber: { shape: 'image', color: '#2a2534', defaultColor: '#2a2534', defaultSize: 3, imagePath: 'static_pages/casualty/images/van_amber.jpg' },
    lorry_amber: { shape: 'image', color: '#2a2534', defaultColor: '#2a2534', defaultSize: 3, imagePath: 'static_pages/casualty/images/lorry_amber.jpg' },
    car_red: { shape: 'image', color: '#2a2534', defaultColor: '#2a2534', defaultSize: 3, imagePath: 'static_pages/casualty/images/car_red.png' },
    suv_red: { shape: 'image', color: '#2a2534', defaultColor: '#2a2534', defaultSize: 3, imagePath: 'static_pages/casualty/images/suv_red.png' },
    moped_red: { shape: 'image', color: '#2a2534', defaultColor: '#2a2534', defaultSize: 3, imagePath: 'static_pages/casualty/images/moped_red.png' },
    motorBike_red: { shape: 'image', color: '#2a2534', defaultColor: '#2a2534', defaultSize: 3, imagePath: 'static_pages/casualty/images/motor_bike_red.png' },
    van_red: { shape: 'image', color: '#2a2534', defaultColor: '#2a2534', defaultSize: 3, imagePath: 'static_pages/casualty/images/van_red.jpg' },
    lorry_red: { shape: 'image', color: '#2a2534', defaultColor: '#2a2534', defaultSize: 3, imagePath: 'static_pages/casualty/images/lorry_red.jpg' },
    lorry_both: { shape: 'image', color: '#2a2534', defaultColor: '#2a2534', defaultSize: 3, imagePath: 'static_pages/casualty/images/lorry_both.jpg' },
    van_both: { shape: 'image', color: '#2a2534', defaultColor: '#2a2534', defaultSize: 3, imagePath: 'static_pages/casualty/images/van_both.jpg' },
    car_both: { shape: 'image', color: '#2a2534', defaultColor: '#2a2534', defaultSize: 3, imagePath: 'static_pages/casualty/images/car_both.png' },
    suv_both: { shape: 'image', color: '#2a2534', defaultColor: '#2a2534', defaultSize: 3, imagePath: 'static_pages/casualty/images/suv_both.png' },
    moped_both: { shape: 'image', color: '#2a2534', defaultColor: '#2a2534', defaultSize: 3, imagePath: 'static_pages/casualty/images/moped_both.png' },
    motorBike_both: { shape: 'image', color: '#2a2534', defaultColor: '#2a2534', defaultSize: 3, imagePath: 'static_pages/casualty/images/motorBike_both.png' },
    car_red: { shape: 'image', color: '#2a2534', defaultColor: '#2a2534', defaultSize: 3, imagePath: 'static_pages/casualty/images/car_red.png' },
    suv_red: { shape: 'image', color: '#2a2534', defaultColor: '#2a2534', defaultSize: 3, imagePath: 'static_pages/casualty/images/suv_red.png' },
    moped_red: { shape: 'image', color: '#2a2534', defaultColor: '#2a2534', defaultSize: 3, imagePath: 'static_pages/casualty/images/moped_red.png' },
    operation: { shape: 'image', color: '#2a2534', defaultColor: '#2a2534', defaultSize: 3, imagePath: 'images/operation.png' },
};



const colours = [
    { name: "Grey", value: "#666" },
    { name: "Red", value: "#F44336" },
    { name: "Black", value: "#000000" },
    { name: "Green", value: "#4CAF50" },
    { name: "Amber", value: "#FF6B35" },
    { name: "Blue", value: "#2196F3" },

];

const linestyles = [
    { name: "Solid", value: "solid" },
    { name: "Dashed", value: "dashed" },
    { name: "Dotted", value: "dotted" }
];

const entityTypes = [
    { name: 'Claims Validation', value: 'Claims Validation' },
    { name: 'Motor Accident', value: 'Motor Accident' },
    { name: 'Motor Fraud', value: 'Motor Fraud' },
]
const hazeColours = {
    Blue: { name: 'Blue', value: "#2196F3", cssStyle: 'parent-node-glow-blue', cssStyleBackground: 'parent-node-background-blue' },
    Red: { name: "Red", value: "#F44336", cssStyle: 'parent-node-glow-red', cssStyleBackground: 'parent-node-background-red' },
    Green: { name: "Green", value: "#4CAF50", cssStyle: 'parent-node-glow-green', cssStyleBackground: 'parent-node-background-green' },
}

const policyTypes = [
    { name: "Personal", value: "Personal" },
    { name: "Commercial", value: "Commercial" },
    { name: "Household", value: "Household" },
    { name: "Business", value: "Business" },
    { name: "Travel", value: "Travel" },
    { name: "Multiple", value: "Multiple" }
];

const ccmsSpecial = [
    { name: "High Performance", value: "High Performance" },
    { name: "High Value", value: "High Value" },
    { name: "Premium/Luxury", value: "Premium/Luxury" },
    { name: "Classic", value: "Classic" },
    { name: "Cloned", value: "Cloned" },
    { name: "Other", value: "Other" },
]

const lvSpecial = [
    { name: "Car/SUV", value: "Car/SUV" },
    { name: "SWB", value: "SWB" },
    { name: "LWB", value: "LWB" },
    { name: "HGV", value: "HGV" },
    { name: "Panel Van", value: "Panel Van" },
    { name: "Flat Bed", value: "Flat Bed" },
    { name: "Farm Vehicle", value: "Farm Vehicle" },
    { name: "Cloned", value: "Cloned" },
    { name: "Other", value: "Other" },
]

let nodes = [];
let links = [];

let activeNode = null;
let dragStartCoords = { x: 0, y: 0 };
let nodeStartPos = { x: 0, y: 0 };

const sizeMultiplier = 8;

let connectingMode = false;
let renamingMode = false;
let recoloringNodeMode = false;
let isViewMode = false;

let panZoomInstance = null;

let history = [];
let historyIndex = -1;

let resizeType = 'both'; // Track what we're resizing

let tooltip = null;
let tooltipTimeout = null;
let isMultiMoving = false;
let multiMoveNodes = [];
let multiMoveStartPositions = [];

const SNAP_THRESHOLD = 20; // Distance threshold for snapping (pixels)
let snapLines = []; // Visual snap lines for feedback

function startResize(event) {
    event.stopPropagation();
    event.preventDefault();
    
    if (connectingMode || renamingMode || recoloringNodeMode) {
        return;
    }
    
    isResizing = true;
    const nodeId = event.target.getAttribute('data-node-id');
    resizeType = event.target.getAttribute('data-resize-type') || 'both';
    resizingNode = nodes.find(n => n.id === nodeId);
    
    if (resizingNode) {
        const svgRect = svg.getBoundingClientRect();
        resizeStartCoords.x = event.clientX - svgRect.left;
        resizeStartCoords.y = event.clientY - svgRect.top;

        // Initialize width/height if not set
        if (!resizingNode.width) resizingNode.width = resizingNode.size * 2;
        if (!resizingNode.height) resizingNode.height = resizingNode.size * 2;

        resizeStartSize = resizingNode.size;

        // Store initial dimensions and position
        resizingNode.startWidth = resizingNode.width;
        resizingNode.startHeight = resizingNode.height;
        resizingNode.startX = resizingNode.x;
        resizingNode.startY = resizingNode.y;
        
        // Add global mouse event listeners
        document.addEventListener('mousemove', handleResize);
        document.addEventListener('mouseup', endResize);
        
        // Set appropriate cursor
        const cursorMap = {
            'both': 'nw-resize',
            'width': 'ew-resize',
            'height': 'ns-resize'
        };
        svg.style.cursor = cursorMap[resizeType];
    }
}

let recolouringBorderBoxMode = false;

// Add this event listener near your other button event listeners
// recolourBorderBoxBtn.addEventListener('click', () => {
//     recolouringBorderBoxMode = !recolouringBorderBoxMode;
//     recolourBorderBoxBtn.textContent = recolouringBorderBoxMode ? 'Cancel Border Box Edit' : 'Edit Border Box';
    
//     // Turn off other modes when this mode is activated
//     if(recolouringBorderBoxMode) {
//         connectingMode = false;
//         connectBtn.textContent = 'Connect Nodes';
//         renamingMode = false;
//         renameBtn.textContent = 'Rename Node';
//         recoloringNodeMode = false;
//         recolorNodeBtn.textContent = 'Recolor Node';
//         renamingLinkMode = false;
//         document.getElementById('renameLink-btn').textContent = 'Edit Link';
//     }
//     updateEditingModeVisual()
// });

let recoloringEntityMode = false;

// Add this event listener near your other button event listeners
// document.getElementById('recolorEntity-btn').addEventListener('click', () => {
//     recoloringEntityMode = !recoloringEntityMode;
//     document.getElementById('recolorEntity-btn').textContent = recoloringEntityMode ? 'Cancel Entity Edit' : 'Recolor Entity';
    
//     // Turn off other modes when this mode is activated
//     if(recoloringEntityMode) {
//         connectingMode = false;
//         connectBtn.textContent = 'Connect Nodes';
//         renamingMode = false;
//         renameBtn.textContent = 'Rename Node';
//         recolouringBorderBoxMode = false;
//         document.getElementById('recolourBorderBox-btn').textContent = 'Recolour Border Box';
//         renamingLinkMode = false;
//         document.getElementById('renameLink-btn').textContent = 'Edit Link';
//     }
//     updateEditingModeVisual()
// });

function handleResize(event) {
    if (!isResizing || !resizingNode) return;

    const svgRect = svg.getBoundingClientRect();
    const currentX = event.clientX - svgRect.left;
    const currentY = event.clientY - svgRect.top;

    // Calculate distance moved
    const deltaX = currentX - resizeStartCoords.x;
    const deltaY = currentY - resizeStartCoords.y;

    // Calculate size changes based on resize type
    const sensitivity = sizeMultiplier * 4;

    if (resizeType === 'both' || resizeType === 'width') {
        const widthDelta = deltaX / sensitivity;
        const newWidth = Math.max(1, resizingNode.startWidth + widthDelta);

        // Move center position by half the TOTAL width change from start to grow from one side only
        const totalWidthChange = newWidth - resizingNode.startWidth;
        const newX = resizingNode.startX + (totalWidthChange / 2);

        console.log(`Width resize: startX=${resizingNode.startX}, startWidth=${resizingNode.startWidth}, newWidth=${newWidth}, change=${totalWidthChange}, newX=${newX}`);

        resizingNode.x = newX;
        resizingNode.width = newWidth;
    }

    if (resizeType === 'both' || resizeType === 'height') {
        const heightDelta = deltaY / sensitivity;
        const newHeight = Math.max(1, resizingNode.startHeight + heightDelta);

        // Move center position by half the TOTAL height change from start to grow from one side only
        const totalHeightChange = newHeight - resizingNode.startHeight;
        const newY = resizingNode.startY + (totalHeightChange / 2);

        console.log(`Height resize: startY=${resizingNode.startY}, startHeight=${resizingNode.startHeight}, newHeight=${newHeight}, change=${totalHeightChange}, newY=${newY}`);

        resizingNode.y = newY;
        resizingNode.height = newHeight;
    }

    drawNetwork();
}

function endResize() {
    if (isResizing) {
        isResizing = false;

        // Clean up temporary properties
        if (resizingNode) {
            delete resizingNode.startWidth;
            delete resizingNode.startHeight;
            delete resizingNode.startX;
            delete resizingNode.startY;
        }
        
        resizingNode = null;
        resizeType = 'both';
        
        // Remove global event listeners
        document.removeEventListener('mousemove', handleResize);
        document.removeEventListener('mouseup', endResize);
        
        svg.style.cursor = 'grab';
        saveState();
    }
}

function saveState() {
    // Clear any "forward" history
    history = history.slice(0, historyIndex + 1);
    
    // Save a deep copy of the current state
    history.push({
        nodes: JSON.parse(JSON.stringify(nodes)),
        links: JSON.parse(JSON.stringify(links))
    });

    historyIndex++;

    // Optional: Limit history size
    if (history.length > 20) {
        history.shift();
        historyIndex--;
    }
}

function undo() {
    if (historyIndex > 0) {
        historyIndex--;
        const previousState = history[historyIndex];
        nodes = JSON.parse(JSON.stringify(previousState.nodes));
        links = JSON.parse(JSON.stringify(previousState.links));
        drawNetwork();
    }
}

function redo() {
    if (historyIndex < history.length - 1) {
        historyIndex++;
        const nextState = history[historyIndex];
        nodes = JSON.parse(JSON.stringify(nextState.nodes));
        links = JSON.parse(JSON.stringify(nextState.links));
        drawNetwork();
    }
}

function createNode(name, x, y, color, size, info, type, parentId = null) {
    const node = {
        id: `node-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
        name: name,
        x: x,
        y: y,
        color: color,
        size: size,
        info: info,
        type: type,
        childrenVisible: true,  // For toggling child visibility
        visible: true,          // For being visible itself
        // Add default border properties for entities
        borderColor: type === 'entity' ? '#000000' : undefined,
        borderWidth: type === 'entity' ? '2' : undefined,
        textColour: '#000000', // Default text color
    };
    nodes.push(node);

    if (parentId) {
        links.push({
            sourceId: parentId,
            targetId: node.id
        });
    }

    drawNetwork();
    saveState();
}

function simpleWrapText(text, maxCharsPerLine = 20) {
    if (!text || text.length === 0) {
        return [''];
    }
    
    // First split by explicit newlines (\n)
    const paragraphs = text.split('\n');
    const allLines = [];
    
    paragraphs.forEach(paragraph => {
        if (paragraph.length <= maxCharsPerLine) {
            allLines.push(paragraph);
        } else {
            const words = paragraph.split(' ');
            let currentLine = '';
            
            for (const word of words) {
                if ((currentLine + ' ' + word).length <= maxCharsPerLine) {
                    currentLine = currentLine ? currentLine + ' ' + word : word;
                } else {
                    if (currentLine) {
                        allLines.push(currentLine);
                        currentLine = word;
                    } else {
                        // Word is longer than max chars, split it
                        allLines.push(word.substring(0, maxCharsPerLine));
                        currentLine = word.substring(maxCharsPerLine);
                    }
                }
            }
            
            if (currentLine) {
                allLines.push(currentLine);
            }
        }
    });
    
    return allLines;
}

let renamingLinkMode = false;

document.getElementById('renameLink-btn').addEventListener('click', function() {
    renamingLinkMode = !renamingLinkMode;
    this.textContent = renamingLinkMode ? 'Cancel Edir Link' : 'Edit Link';
    drawNetwork();
});


function drawNetwork(flag = false) {
    graphLayer.innerHTML = '';
    // Create a banner element
    

    if (flag) {
        palette.classList.add('palette-hidden');
        paletteToggle.classList.add('palette-hidden');
    }
    else {
    
        if (nodes.length === 0) {
            // Hide palette when no nodes exist
            if (palette) palette.classList.add('palette-hidden');
            if (paletteToggle) paletteToggle.classList.add('palette-hidden');
        } else {
            // Show palette when nodes exist
            if (palette) palette.classList.remove('palette-hidden');
            if (paletteToggle) paletteToggle.classList.remove('palette-hidden');
        }
    }

     // Create arrow marker definition (only needs to be done once)
     let defs = document.getElementById('arrow-defs');
     if (!defs) {
         defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
         defs.setAttribute('id', 'arrow-defs');
         
         const marker = document.createElementNS('http://www.w3.org/2000/svg', 'marker');
         marker.setAttribute('id', 'arrowhead');
         marker.setAttribute('markerWidth', '10');
         marker.setAttribute('markerHeight', '7');
         marker.setAttribute('refX', '9');
         marker.setAttribute('refY', '3.5');
         marker.setAttribute('orient', 'auto');
         
         const polygon = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
         polygon.setAttribute('points', '0 0, 10 3.5, 0 7');
         polygon.setAttribute('fill', '#666');
         
         marker.appendChild(polygon);
         defs.appendChild(marker);
         graphLayer.appendChild(defs);
     }

    // Filter visible nodes
    const visibleNodes = nodes.filter(node => isNodeVisible(node.id));
    const visibleNodeIds = new Set(visibleNodes.map(node => node.id));

    // Only draw links between visible nodes
    const visibleLinks = links.filter(link => 
        visibleNodeIds.has(link.sourceId) && visibleNodeIds.has(link.targetId)
    );


    visibleNodes.filter(node => {
        const typeConfig = (node.type && NODE_TYPES[node.type]) ? NODE_TYPES[node.type] : NODE_TYPES.default;
        return typeConfig.shape === 'borderBox';
    }).forEach(node => {
        const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        g.setAttribute('class', 'node border-box-background');
        g.setAttribute('transform', `translate(${node.x}, ${node.y})`);
        g.setAttribute('data-id', node.id);

        // Use separate width and height if available, otherwise fall back to size-based dimensions
        const width = node.width ? node.width * sizeMultiplier : node.size * sizeMultiplier * 2;
        const height = node.height ? node.height * sizeMultiplier : node.size * sizeMultiplier * 2;
        
        // Create grey background rectangle (slightly larger than the border)
        const backgroundRect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        backgroundRect.setAttribute('x', -width / 2 - 2); // 2px padding
        backgroundRect.setAttribute('y', -height / 2 - 2); // 2px padding  
        backgroundRect.setAttribute('width', width + 4); // 4px total padding
        backgroundRect.setAttribute('height', height + 4); // 4px total padding
        backgroundRect.setAttribute('fill', '#d0d2d9'); // Light grey background
        backgroundRect.setAttribute('fill-opacity', '0.3'); // Semi-transparent
        backgroundRect.setAttribute('stroke', 'none');
        g.appendChild(backgroundRect);
        
        // Create the actual border box
        const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        rect.setAttribute('x', -width / 2);
        rect.setAttribute('y', -height / 2);
        rect.setAttribute('width', width);
        rect.setAttribute('height', height);
        rect.setAttribute('fill', 'transparent');

        // Apply custom border color and style
        const borderColor = node.borderColor || '#000000';
        const borderStyle = node.borderStyle || 'solid';

        rect.setAttribute('stroke', borderColor);
        rect.setAttribute('stroke-width', '2');

        // Apply border style
        if (borderStyle === 'dashed') {
            rect.setAttribute('stroke-dasharray', '5,5');
        } else if (borderStyle === 'dotted') {
            rect.setAttribute('stroke-dasharray', '2,2');
        } else {
            // solid - remove any dasharray
            rect.removeAttribute('stroke-dasharray');
        }

        g.appendChild(rect);

        // Add resize handles for borderBox in design mode
        if (!isViewMode) {
            // Bottom-right corner resize handle (both width and height)
            const resizeHandleBR = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
            resizeHandleBR.setAttribute('x', width / 2 - 5);
            resizeHandleBR.setAttribute('y', height / 2 - 5);
            resizeHandleBR.setAttribute('width', 10);
            resizeHandleBR.setAttribute('height', 10);
            resizeHandleBR.setAttribute('fill', '#4CAF50');
            resizeHandleBR.setAttribute('stroke', '#333');
            resizeHandleBR.setAttribute('stroke-width', '1');
            resizeHandleBR.setAttribute('cursor', 'nw-resize');
            resizeHandleBR.setAttribute('class', 'resize-handle');
            resizeHandleBR.setAttribute('data-node-id', node.id);
            resizeHandleBR.setAttribute('data-resize-type', 'both');
            resizeHandleBR.addEventListener('mousedown', startResize);
            g.appendChild(resizeHandleBR);

            // Right edge resize handle (width only)
            const resizeHandleR = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
            resizeHandleR.setAttribute('x', width / 2 - 5);
            resizeHandleR.setAttribute('y', -5);
            resizeHandleR.setAttribute('width', 10);
            resizeHandleR.setAttribute('height', 10);
            resizeHandleR.setAttribute('fill', '#2196F3');
            resizeHandleR.setAttribute('stroke', '#333');
            resizeHandleR.setAttribute('stroke-width', '1');
            resizeHandleR.setAttribute('cursor', 'ew-resize');
            resizeHandleR.setAttribute('class', 'resize-handle');
            resizeHandleR.setAttribute('data-node-id', node.id);
            resizeHandleR.setAttribute('data-resize-type', 'width');
            resizeHandleR.addEventListener('mousedown', startResize);
            g.appendChild(resizeHandleR);

            // Bottom edge resize handle (height only)
            const resizeHandleB = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
            resizeHandleB.setAttribute('x', -5);
            resizeHandleB.setAttribute('y', height / 2 - 5);
            resizeHandleB.setAttribute('width', 10);
            resizeHandleB.setAttribute('height', 10);
            resizeHandleB.setAttribute('fill', '#FF9800');
            resizeHandleB.setAttribute('stroke', '#333');
            resizeHandleB.setAttribute('stroke-width', '1');
            resizeHandleB.setAttribute('cursor', 'ns-resize');
            resizeHandleB.setAttribute('class', 'resize-handle');
            resizeHandleB.setAttribute('data-node-id', node.id);
            resizeHandleB.setAttribute('data-resize-type', 'height');
            resizeHandleB.addEventListener('mousedown', startResize);
            g.appendChild(resizeHandleB);
        }

        // Add event listeners
        g.addEventListener('mousedown', startDrag);
        g.addEventListener('click', handleNodeClick);
        g.addEventListener('contextmenu', handleNodeClick); // This will handle right-clicks
        g.addEventListener('mouseenter', function(event) {
            // For border boxes, show tooltip with border info
            const tooltipNode = {
                ...node,
                info: node.info || `Border Box\nColor: ${node.borderColor || '#000000'}\nStyle: ${node.borderStyle || 'solid'}`
            };
            showTooltip(event, tooltipNode);
        });
        g.addEventListener('mouseleave', hideTooltip);
        g.addEventListener('mousemove', function(event) {
            updateTooltipPosition(event);
        });

        graphLayer.appendChild(g);
    });




    // Draw links
    visibleLinks.forEach(link => {
 
        const sourceNode = nodes.find(n => n.id === link.sourceId);
        const targetNode = nodes.find(n => n.id === link.targetId);
        if (sourceNode && targetNode) {

            const dx = targetNode.x - sourceNode.x;
            const dy = targetNode.y - sourceNode.y;
            const angle = Math.atan2(dy, dx);
            
            // Calculate the target node radius (approximate)
            const targetTypeConfig = (targetNode.type && NODE_TYPES[targetNode.type]) ? NODE_TYPES[targetNode.type] : NODE_TYPES.default;
        
            // Calculate the target node radius based on its shape
            let targetRadius;
            if (targetTypeConfig.shape === 'rectangle') {
                // For rectangles, use the larger dimension
                const rectWidth = targetNode.size * sizeMultiplier * 3;
                const rectHeight = targetNode.size * sizeMultiplier * 2;
                // Calculate distance to rectangle edge based on angle
                const absAngle = Math.abs(angle);
                if (absAngle < Math.atan2(rectHeight, rectWidth) || absAngle > Math.PI - Math.atan2(rectHeight, rectWidth)) {
                    // Arrow approaches from left/right
                    targetRadius = rectWidth / 2 + 5;
                } else {
                    // Arrow approaches from top/bottom
                    targetRadius = rectHeight / 2 + 5;
                }
            } else if (targetTypeConfig.shape === 'entity') {
                // For entity nodes, use the larger dimension
                const entityWidth = targetNode.size * sizeMultiplier * 4;
                const entityHeight = targetNode.size * sizeMultiplier * 3;
                // Calculate distance to entity edge based on angle
                const absAngle = Math.abs(angle);
                if (absAngle < Math.atan2(entityHeight, entityWidth) || absAngle > Math.PI - Math.atan2(entityHeight, entityWidth)) {
                    // Arrow approaches from left/right
                    targetRadius = entityWidth / 2 + 5;
                } else {
                    // Arrow approaches from top/bottom
                    targetRadius = entityHeight / 2 + 5;
                }
            } else if (targetTypeConfig.shape === 'borderBox') {
                // For border boxes, use actual width/height if available
                const borderWidth = targetNode.width ? targetNode.width * sizeMultiplier : targetNode.size * sizeMultiplier * 2;
                const borderHeight = targetNode.height ? targetNode.height * sizeMultiplier : targetNode.size * sizeMultiplier * 2;
                
                // Calculate distance to border box edge based on angle
                const absAngle = Math.abs(angle);
                if (absAngle < Math.atan2(borderHeight, borderWidth) || absAngle > Math.PI - Math.atan2(borderHeight, borderWidth)) {
                    // Arrow approaches from left/right
                    targetRadius = borderWidth / 2 + 5;
                } else {
                    // Arrow approaches from top/bottom
                    targetRadius = borderHeight / 2 + 5;
                }
            
            } else if (targetTypeConfig.shape === 'square') {
                // For squares, use half the width/height
                const squareSize = targetNode.size * sizeMultiplier * 2;
                targetRadius = (squareSize / 2) * Math.sqrt(2) + 5; // Diagonal distance to corner + padding
            } else if (targetTypeConfig.shape === 'icon') {
                // For icons, use the icon size
                targetRadius = targetNode.size * sizeMultiplier + 8; // Icon radius + padding
            } else {
                // For circles (default)
                targetRadius = targetNode.size * sizeMultiplier + 5; // Circle radius + padding
            }
            
            // Adjust the end point to stop at the edge of the target node
            const adjustedEndX = targetNode.x - Math.cos(angle) * targetRadius;
            const adjustedEndY = targetNode.y - Math.sin(angle) * targetRadius;

            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('class', 'link');
            line.setAttribute('x1', sourceNode.x);
            line.setAttribute('y1', sourceNode.y);
            line.setAttribute('x2', adjustedEndX);  // Use adjusted coordinates
            line.setAttribute('y2', adjustedEndY);  // Use adjusted coordinates
            line.setAttribute('stroke', link.linkColor || '#666'); // Use link color
            line.setAttribute('stroke-width', '2');

            if(targetNode.type !== 'connector') {
                // Create unique marker for each color
                const markerId = `arrowhead-${(link.linkColor || '#666').replace('#', '')}`;
                
                // Check if marker exists, create if not
                let marker = document.getElementById(markerId);
                if (!marker) {
                    marker = document.createElementNS('http://www.w3.org/2000/svg', 'marker');
                    marker.setAttribute('id', markerId);
                    marker.setAttribute('markerWidth', '10');
                    marker.setAttribute('markerHeight', '7');
                    marker.setAttribute('refX', '9');
                    marker.setAttribute('refY', '3.5');
                    marker.setAttribute('orient', 'auto');
                    
                    const polygon = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
                    polygon.setAttribute('points', '0 0, 10 3.5, 0 7');
                    polygon.setAttribute('fill', link.linkColor || '#666');
                    
                    marker.appendChild(polygon);
                    defs.appendChild(marker);
                }
                
                line.setAttribute('marker-end', `url(#${markerId})`);
            }



            line.setAttribute('data-source-id', link.sourceId);
            line.setAttribute('data-target-id', link.targetId);

            // Apply line style
            const linkStyle = link.linkStyle || 'solid';
            if (linkStyle === 'dashed') {
                line.setAttribute('stroke-dasharray', '5,5');
            } else if (linkStyle === 'dotted') {
                line.setAttribute('stroke-dasharray', '2,2');
            }

            line.onclick = null;
            line.oncontextmenu = null; // Remove previous handlers

            if (!isViewMode && renamingLinkMode) {
                // Left-click for rename when in renaming mode
                line.onclick = function(event) {
                    event.preventDefault();
                    event.stopPropagation();
                    renameLink(event);
                };
            } else if (!isViewMode) {
                // Right-click to show context menu
                line.oncontextmenu = function(event) {
                    event.preventDefault();
                    event.stopPropagation();
                    showLinkContextMenu(event, link);
                };
                
                // Left-click to show context menu as well (for easier access)
                line.onclick = function(event) {
                    event.preventDefault();
                    event.stopPropagation();
                    showLinkContextMenu(event, link);
                };
            }

            graphLayer.appendChild(line);
            

            // Replace the existing link text rendering section in drawNetwork with this:
            if (link.name) {
                const namewrapped = simpleWrapText(link.name.trim(), 20);
                
                const midX = (sourceNode.x + adjustedEndX) / 2;
                const midY = (sourceNode.y + adjustedEndY) / 2;
                
                // Calculate starting Y position for multi-line text
                const totalLines = namewrapped.length;
                const lineHeight = 16; // Height between lines
                const startY = midY - ((totalLines - 1) * lineHeight / 2) - 8; // Center the text block vertically
                
                // Calculate the background box dimensions for link text
                const longestLine = namewrapped.reduce((a, b) => a.length > b.length ? a : b, '');
                const textWidth = longestLine.length * (11 * 0.6); // 11px font size * 0.6 for width estimation
                const textHeight = totalLines * lineHeight;
                
                // Create white background rectangle for link text
                const linkBgRect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
                linkBgRect.setAttribute('x', midX - (textWidth / 2) - 3); // Center with padding
                linkBgRect.setAttribute('y', startY - (lineHeight / 2) - 1); // Top with padding
                linkBgRect.setAttribute('width', textWidth + 6); // Width with padding
                linkBgRect.setAttribute('height', textHeight + 2); // Height with padding
                linkBgRect.setAttribute('fill', 'white');
                // linkBgRect.setAttribute('fill-opacity', '0.9'); // Slightly transparent
                // linkBgRect.setAttribute('stroke', '#ddd');
                linkBgRect.setAttribute('stroke-width', '0.5');
                linkBgRect.setAttribute('rx', '2'); // Rounded corners
                linkBgRect.setAttribute('ry', '2'); // Rounded corners
                graphLayer.appendChild(linkBgRect);
                
                namewrapped.forEach((textLine, index) => {
                    const linkText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
                    
                    linkText.textContent = textLine;
                    linkText.setAttribute('x', midX);
                    linkText.setAttribute('y', startY + (index * lineHeight)); // Position each line
                    linkText.setAttribute('text-anchor', 'middle');
                    linkText.setAttribute('dominant-baseline', 'central'); // Add this line for vertical centering
                    linkText.setAttribute('fill', '#333');
                    linkText.setAttribute('font-size', '11px');
                    linkText.setAttribute('font-weight', 'bold');
                    graphLayer.appendChild(linkText);
                });

            }
            
        }
    });

    // Draw visible nodes
    visibleNodes.filter(node => {
        const typeConfig = (node.type && NODE_TYPES[node.type]) ? NODE_TYPES[node.type] : NODE_TYPES.default;
        return typeConfig.shape !== 'borderBox';
        }).forEach((node, index) => {
            // ... existing node drawing code for all other node types ...
            const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
            g.setAttribute('class', 'node');
            g.setAttribute('transform', `translate(${node.x}, ${node.y})`);
            g.setAttribute('data-id', node.id);

            const isParent = hasChildren(node.id);
            if (isParent  && node.hazeCssStyle) {
                g.classList.add(node.hazeCssStyle);
            } else if (isParent && !node.hazeCssStyle) {
                g.classList.add('parent-node-glow-blue');
            }

            // Add visual indicator for nodes with hidden children
            if (isViewMode && hasChildren(node.id) && !node.childrenVisible) {
                // Add a small indicator (like a "+" sign) to show the node has hidden children
                const indicator = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
                indicator.setAttribute('r', '8');
                indicator.setAttribute('cx', node.size * sizeMultiplier + 10);
                indicator.setAttribute('cy', -node.size * sizeMultiplier - 10);
                indicator.setAttribute('fill', '#ff6b6b');
                indicator.setAttribute('stroke', '#fff');
                indicator.setAttribute('stroke-width', '2');
                g.appendChild(indicator);

                const plusText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
                plusText.textContent = '+';
                plusText.setAttribute('x', node.size * sizeMultiplier + 10);
                plusText.setAttribute('y', -node.size * sizeMultiplier - 6);
                plusText.setAttribute('text-anchor', 'middle');
                plusText.setAttribute('fill', 'white');
                plusText.setAttribute('font-size', '12px');
                plusText.setAttribute('font-weight', 'bold');
                g.appendChild(plusText);
            }

            // Create shape based on type
            const typeConfig = (node.type && NODE_TYPES[node.type]) ? NODE_TYPES[node.type] : NODE_TYPES.default;

            if (typeConfig.shape === 'entity') {
                const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
                const size = node.size * sizeMultiplier;
                const width = size * 6; // Make entity wider than rectangle
                const height = size * 3; // Make entity taller to fit 3 lines
                rect.setAttribute('x', -width / 2);
                rect.setAttribute('y', -height / 2);
                rect.setAttribute('width', width);
                rect.setAttribute('height', height);
                rect.setAttribute('fill', '#FFFFFF'); // Keep fill white/transparent
                rect.setAttribute('stroke', node.borderColor || node.color || '#FF6B35'); // Use borderColor first, then fallback
                rect.setAttribute('rx', '10'); // Add rounded corners
                rect.setAttribute('ry', '10'); // Add rounded corners

                const borderWidth = node.borderWidth || '2';
                rect.setAttribute('stroke-width', borderWidth);

                // Add parent node styling if this node has children
                if (hasChildren(node.id)) {
                    // const hazeBackgroundClass = node.hazeCssStyle ? hazeColours[node.hazeCssStyle]?.cssStyleBackground : null;
                    
                    const hazeBackgroundClass = Object.values(hazeColours).find(
                        colour => colour.cssStyle === node.hazeCssStyle
                    )?.cssStyleBackground || null;

                   
                    if (hazeBackgroundClass) {
                        rect.classList.add(hazeBackgroundClass);
                    } else {
                        rect.classList.add('parent-node-background-blue');
                    }
                }

                g.appendChild(rect);
            
                // Add horizontal divider lines
                const line1 = document.createElementNS('http://www.w3.org/2000/svg', 'line');
                line1.setAttribute('x1', -width / 2);
                line1.setAttribute('y1', -height / 6);
                line1.setAttribute('x2', width / 2);
                line1.setAttribute('y2', -height / 6);
                line1.setAttribute('stroke', '#333');
                line1.setAttribute('stroke-width', '1');
                g.appendChild(line1);
            
                const line2 = document.createElementNS('http://www.w3.org/2000/svg', 'line');
                line2.setAttribute('x1', -width / 2);
                line2.setAttribute('y1', height / 6);
                line2.setAttribute('x2', width / 2);
                line2.setAttribute('y2', height / 6);
                line2.setAttribute('stroke', '#333');
                line2.setAttribute('stroke-width', '1');
                g.appendChild(line2);
            
    
                // Add text for the three lines of information
                if (node.info) {
                    const infoLines = node.info.split('|'); // Use | as separator for the 3 lines
                    const maxWidth = width - 10; // Leave 10px padding on each side
                    
                    // Line 1 (top section)
                    if (infoLines[0] && infoLines[0].trim() !== '') {
                        const text1Lines = simpleWrapText(infoLines[0].trim(), 35);
                        const sectionCenterY = -height / 3;
                        const startY = sectionCenterY - ((text1Lines.length - 1) * 8); // Center the text block
                        
                        text1Lines.forEach((line, index) => {
                            const text1 = document.createElementNS('http://www.w3.org/2000/svg', 'text');
                            text1.textContent = line;
                            text1.setAttribute('x', '0');
                            text1.setAttribute('y', startY + (index * 16)); // 12px line spacing
                            text1.setAttribute('text-anchor', 'middle');
                            text1.setAttribute('dominant-baseline', 'middle');
                            text1.setAttribute('fill', '#000000');
                            text1.setAttribute('font-size', '10px');
                            text1.setAttribute('font-weight', 'normal');
                            g.appendChild(text1);
                        });
                    }
                    
                    // Line 2 (middle section)  
                    if (infoLines[1] && infoLines[1].trim() !== '') {
                        const text2Lines = simpleWrapText(infoLines[1].trim(), 35); // Fixed: was using infoLines[0]
                        const sectionCenterY = 0;
                        const startY = sectionCenterY - ((text2Lines.length - 1) * 8); // Center the text block
                        
                        text2Lines.forEach((line, index) => {
                            const text2 = document.createElementNS('http://www.w3.org/2000/svg', 'text');
                            text2.textContent = line;
                            text2.setAttribute('x', '0');
                            text2.setAttribute('y', startY + (index * 16)); // 12px line spacing
                            text2.setAttribute('text-anchor', 'middle');
                            text2.setAttribute('dominant-baseline', 'middle');
                            text2.setAttribute('fill', '#000000');
                            text2.setAttribute('font-size', '10px');
                            text2.setAttribute('font-weight', 'normal');
                            g.appendChild(text2);
                        });
                    }
                    
                    // Line 3 (bottom section)
                    if (infoLines[2] && infoLines[2].trim() !== '') {
                        const text3Lines = simpleWrapText(infoLines[2].trim(), 35); // Fixed: was using infoLines[0]
                        const sectionCenterY = height / 3;
                        const startY = sectionCenterY - ((text3Lines.length - 1) * 8); // Center the text block
                        
                        text3Lines.forEach((line, index) => {
                            const text3 = document.createElementNS('http://www.w3.org/2000/svg', 'text');
                            text3.textContent = line;
                            text3.setAttribute('x', '0');
                            text3.setAttribute('y', startY + (index * 16)); // 12px line spacing
                            text3.setAttribute('text-anchor', 'middle');
                            text3.setAttribute('dominant-baseline', 'middle');
                            text3.setAttribute('fill', '#000000');
                            text3.setAttribute('font-size', '10px');
                            text3.setAttribute('font-weight', 'normal');
                            g.appendChild(text3);
                        });
                    }
                }

            } else if (typeConfig.shape === 'borderBox') {
                const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
                
                // Use separate width and height if available, otherwise fall back to size-based dimensions
                const width = node.width ? node.width * sizeMultiplier : node.size * sizeMultiplier * 2;
                const height = node.height ? node.height * sizeMultiplier : node.size * sizeMultiplier * 2;
                
                rect.setAttribute('x', -width / 2);
                rect.setAttribute('y', -height / 2);
                rect.setAttribute('width', width);
                rect.setAttribute('height', height);
                rect.setAttribute('fill', 'transparent');

                // Apply custom border color and style
                const borderColor = node.borderColor || '#000000';
                const borderStyle = node.borderStyle || 'solid';

                rect.setAttribute('stroke', borderColor);
                rect.setAttribute('stroke-width', '2');

                // Apply border style
                if (borderStyle === 'dashed') {
                    rect.setAttribute('stroke-dasharray', '5,5');
                } else if (borderStyle === 'dotted') {
                    rect.setAttribute('stroke-dasharray', '2,2');
                } else {
                    // solid - remove any dasharray
                    rect.removeAttribute('stroke-dasharray');
                }
                g.appendChild(rect);
            
                // Add multiple resize handles for borderBox in design mode
                if (!isViewMode) {
                    // Bottom-right corner resize handle (both width and height)
                    const resizeHandleBR = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
                    resizeHandleBR.setAttribute('x', width / 2 - 5);
                    resizeHandleBR.setAttribute('y', height / 2 - 5);
                    resizeHandleBR.setAttribute('width', 10);
                    resizeHandleBR.setAttribute('height', 10);
                    resizeHandleBR.setAttribute('fill', '#4CAF50');
                    resizeHandleBR.setAttribute('stroke', '#333');
                    resizeHandleBR.setAttribute('stroke-width', '1');
                    resizeHandleBR.setAttribute('cursor', 'nw-resize');
                    resizeHandleBR.setAttribute('class', 'resize-handle');
                    resizeHandleBR.setAttribute('data-node-id', node.id);
                    resizeHandleBR.setAttribute('data-resize-type', 'both');
                    resizeHandleBR.addEventListener('mousedown', startResize);
                    g.appendChild(resizeHandleBR);
            
                    // Right edge resize handle (width only)
                    const resizeHandleR = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
                    resizeHandleR.setAttribute('x', width / 2 - 5);
                    resizeHandleR.setAttribute('y', -5);
                    resizeHandleR.setAttribute('width', 10);
                    resizeHandleR.setAttribute('height', 10);
                    resizeHandleR.setAttribute('fill', '#2196F3');
                    resizeHandleR.setAttribute('stroke', '#333');
                    resizeHandleR.setAttribute('stroke-width', '1');
                    resizeHandleR.setAttribute('cursor', 'ew-resize');
                    resizeHandleR.setAttribute('class', 'resize-handle');
                    resizeHandleR.setAttribute('data-node-id', node.id);
                    resizeHandleR.setAttribute('data-resize-type', 'width');
                    resizeHandleR.addEventListener('mousedown', startResize);
                    g.appendChild(resizeHandleR);
            
                    // Bottom edge resize handle (height only)
                    const resizeHandleB = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
                    resizeHandleB.setAttribute('x', -5);
                    resizeHandleB.setAttribute('y', height / 2 - 5);
                    resizeHandleB.setAttribute('width', 10);
                    resizeHandleB.setAttribute('height', 10);
                    resizeHandleB.setAttribute('fill', '#FF9800');
                    resizeHandleB.setAttribute('stroke', '#333');
                    resizeHandleB.setAttribute('stroke-width', '1');
                    resizeHandleB.setAttribute('cursor', 'ns-resize');
                    resizeHandleB.setAttribute('class', 'resize-handle');
                    resizeHandleB.setAttribute('data-node-id', node.id);
                    resizeHandleB.setAttribute('data-resize-type', 'height');
                    resizeHandleB.addEventListener('mousedown', startResize);
                    g.appendChild(resizeHandleB);
                }

            } else if (typeConfig.shape === 'icon' && typeConfig.icon) {
                const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
                icon.setAttribute('width', node.size * sizeMultiplier * 2);
                icon.setAttribute('height', node.size * sizeMultiplier * 2);
                icon.setAttribute('x', -node.size * sizeMultiplier);
                icon.setAttribute('y', -node.size * sizeMultiplier);
                icon.setAttribute('viewBox', '0 0 24 24');
                if (typeConfig.rotation) {
                    icon.setAttribute('transform', `rotate(${typeConfig.rotation})`);
                }
                icon.innerHTML = typeConfig.icon;
                icon.setAttribute('fill', node.color);
                g.appendChild(icon);
            } else if (typeConfig.shape === 'rectangle' || typeConfig.shape === 'square') {
                const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
                const size = node.size * sizeMultiplier;
                const width = typeConfig.shape === 'square' ? size * 2 : size * 3;
                rect.setAttribute('x', -width / 2);
                rect.setAttribute('y', -size);
                rect.setAttribute('width', width);
                rect.setAttribute('height', size * 2);
                rect.setAttribute('fill', node.color);

                // Add parent node styling if this node has children
                if (hasChildren(node.id)) {
                    const hazeBackgroundClass = node.hazeColour ? hazeColours[node.hazeColour]?.cssStyleBackground : null;
      
                    if (hazeBackgroundClass) {
                        rect.classList.add(hazeBackgroundClass);
                    } else {
                        rect.classList.add('parent-node-background-blue');
                    }
                }
                g.appendChild(rect);
            }

                // For image nodes, add a background circle for parent nodes:
                else if (typeConfig.shape === 'image') {
                    const imageSize = node.size * sizeMultiplier * 2;
                    
                    // Add background circle for parent nodes
                    if (hasChildren(node.id)) {
                        const backgroundCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
                        backgroundCircle.setAttribute('r', imageSize / 2 + 14); // Increased size to make it larger than the image
                        backgroundCircle.setAttribute('fill', 'rgba(0, 123, 255, 0.15)');
                        backgroundCircle.setAttribute('stroke', 'rgba(0, 123, 255, 0.4)');
                        backgroundCircle.setAttribute('stroke-width', '2');
                        g.appendChild(backgroundCircle);
                    }
                    
                    // Create image element for person node
                    const image = document.createElementNS('http://www.w3.org/2000/svg', 'image');
                    
                    image.setAttributeNS('http://www.w3.org/1999/xlink', 'href', typeConfig.imagePath);
                    image.setAttribute('x', -imageSize / 2); // Center the image
                    image.setAttribute('y', -imageSize / 2);
                    image.setAttribute('width', imageSize);
                    image.setAttribute('height', imageSize);
                    
                    // Optional: Add a circular clipping path to make it round
                    const clipId = `clip-${node.id}`;
                    const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
                    const clipPath = document.createElementNS('http://www.w3.org/2000/svg', 'clipPath');
                    const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
                    
                    clipPath.setAttribute('id', clipId);
                    circle.setAttribute('cx', 0);
                    circle.setAttribute('cy', 0);
                    circle.setAttribute('r', imageSize / 2 + 20); // Increase the radius to make the clipped circle bigger
                    
                    clipPath.appendChild(circle);
                    defs.appendChild(clipPath);
                    g.appendChild(defs);
                    
                    image.setAttribute('clip-path', `url(#${clipId})`);
                    g.appendChild(image);
                } else { // Fallback to circle
                const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
                circle.setAttribute('r', node.size * sizeMultiplier);
                circle.setAttribute('fill', node.color);

                // Add parent node styling if this node has children
                if (hasChildren(node.id)) {
                    const hazeBackgroundClass = node.hazeColour ? hazeColours[node.hazeColour]?.cssStyleBackground : null;
                    if (hazeBackgroundClass) {
                        circle.classList.add(hazeBackgroundClass);
                    } else {
                        circle.classList.add('parent-node-background-blue');
                    }
                }
                g.appendChild(circle);
            }
            
    if (node.name && node.name.trim() !== '' && node.type !== 'connector') {

        const nameWithoutKeys = node.name
            .split('\n')
            .map(line => line.split(': ').pop())
            .join('\n');

        const nameWrapped = simpleWrapText(nameWithoutKeys.trim(), 25);
        
        const typeConfig1 = (node.type && NODE_TYPES[node.type]) ? NODE_TYPES[node.type] : NODE_TYPES.default;

        let baseTextY;
        let fontSize, fontWeight, fontColor;
        
        if (typeConfig1.shape === 'entity') {
            baseTextY = node.size * sizeMultiplier * 1.5 + 20;
            fontSize = '14px';
            fontWeight = 'bold';
            // fontColor = '#000000';
            fontColor = node.textColour || '#000000';

        } else if (typeConfig1.shape === 'rectangle' || typeConfig1.shape === 'square') {
            baseTextY = node.size * sizeMultiplier + 25;
            fontSize = '12px';
            fontWeight = 'bold';
            // fontColor = '#000000';

            fontColor = node.textColour || '#000000';

        } else {
            baseTextY = node.size * sizeMultiplier + 25;
            fontSize = '14px';
            fontWeight = 'bold';
            // fontColor = '#000000';

            fontColor = node.textColour
        }

        // Calculate starting Y position for multi-line text
        const totalLines = nameWrapped.length;
        const lineHeight = 18; // Height between lines for node names
        const startY = baseTextY - ((totalLines - 1) * lineHeight / 2); // Center the text block vertically
        
        // Calculate the background box dimensions
        const longestLine = nameWrapped.reduce((a, b) => a.length > b.length ? a : b, '');
        const textWidth = longestLine.length * (parseInt(fontSize) * 0.6); // Approximate text width
        const textHeight = totalLines * lineHeight;

        // Create white background rectangle
        const backgroundRect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        backgroundRect.setAttribute('x', -(textWidth / 2) - 4); // Center with padding
        backgroundRect.setAttribute('y', startY - (lineHeight / 2) - 2); // Top with padding
        backgroundRect.setAttribute('width', textWidth + 8); // Width with padding
        backgroundRect.setAttribute('height', textHeight + 4); // Height with padding
        backgroundRect.setAttribute('fill', 'white');
        backgroundRect.setAttribute('fill-opacity', '0.9'); // Slightly transparent
        // backgroundRect.setAttribute('stroke', '#ccc');
        backgroundRect.setAttribute('stroke-width', '0.5');
        backgroundRect.setAttribute('rx', '3'); // Rounded corners
        backgroundRect.setAttribute('ry', '3'); // Rounded corners
        g.appendChild(backgroundRect);

        nameWrapped.forEach((textLine, index) => {
            const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
            text.textContent = textLine;
            text.setAttribute('text-anchor', 'middle');
            text.setAttribute('y', startY + (index * lineHeight)); // Position each line
            text.setAttribute('dominant-baseline', 'central'); // Add this line for vertical centering
            text.setAttribute('font-size', fontSize);
            text.setAttribute('font-weight', fontWeight);
            text.setAttribute('fill', node.textColour)
            text.style.position = 'relative';
            text.style.zIndex = '2';
            
            g.appendChild(text);
        });
    }

            // Add event listeners
            g.addEventListener('mousedown', startDrag);
            g.addEventListener('click', handleNodeClick);
            g.addEventListener('contextmenu', handleNodeClick); // This will handle right-clicks

            g.addEventListener('mouseenter', function(event) {
                showTooltip(event, node);
            });
            g.addEventListener('mouseleave', hideTooltip);
            g.addEventListener('mousemove', function(event) {
                updateTooltipPosition(event);
            });

            graphLayer.appendChild(g);
        });
        

    updateParentNodeIndicators();
}

function recolourBorderBox(event) {
    const nodeId = event.currentTarget.getAttribute('data-id');
    const node = nodes.find(n => n.id === nodeId);
    
    // Only allow border box recolouring for border box nodes
    if (!node || node.type !== 'borderBox') {
        message_modal.message("Error", "Please select a border box to edit.");
        return;
    }
    
    // Get current values or defaults
    const currentColor = node.borderColor || '#000000';
    const currentStyle = node.borderStyle || 'solid';
    
    const dropdown = `
        <div class="form-group mb-2">
            <label for="borderBoxColor"><strong>Select Border Color:</strong></label>
            <select class="form-control" id="borderBoxColor">
                <option value="#000000" ${currentColor === '#000000' ? 'selected' : ''}>Default Black</option>
                ${colours.map(colour => `<option value="${colour.value}" ${currentColor === colour.value ? 'selected' : ''}>${colour.name}</option>`).join('')}
            </select>
        </div>
        <div class="form-group mb-2">
            <label for="borderBoxStyle"><strong>Select Border Style:</strong></label>
            <select class="form-control" id="borderBoxStyle">
                ${linestyles.map(style => `<option value="${style.value}" ${currentStyle === style.value ? 'selected' : ''}>${style.name}</option>`).join('')}
            </select>
        </div>
    `;

    confirm_modal.message(
        'Edit Border Box',
        dropdown,
        function() {
            const selectedColor = document.getElementById('borderBoxColor').value;
            const selectedStyle = document.getElementById('borderBoxStyle').value;
            
            // Apply the changes to the node
            node.borderColor = selectedColor;
            node.borderStyle = selectedStyle;
            
            drawNetwork();
            saveState();
            
            // Exit border box edit mode
            recolouringBorderBoxMode = false;
            recolourBorderBoxBtn.textContent = 'Edit Border Box';
            updateEditingModeVisual();
        },
        function() {
            confirm_modal.display(false);
        },
        {}
    );
}

function recolorEntity(event) {
    const nodeId = event.currentTarget.getAttribute('data-id');
    const node = nodes.find(n => n.id === nodeId);
    
    // Only allow entity recoloring for entity nodes
    if (!node || node.type !== 'entity') {
        message_modal.message("Error", "Please select an entity node to edit.");
        return;
    }
    
    // Get current values or defaults
    const currentColor = node.color || '#FF6B35';
    const currentBorderWidth = node.borderWidth || '2';
    
    const dropdown = `
        <div class="form-group mb-2">
            <label for="entityColor"><strong>Select Entity Color:</strong></label>
            <select class="form-control" id="entityColor">
                <option value="#000000" ${currentColor === '#000000' ? 'selected' : ''}>Default Black</option>
                ${colours.map(colour => `<option value="${colour.value}" ${currentColor === colour.value ? 'selected' : ''}>${colour.name}</option>`).join('')}
            </select>
        </div>
        <div class="form-group mb-2">
            <label for="entityBorderWidth"><strong>Select Border Width:</strong></label>
            <select class="form-control" id="entityBorderWidth">
                <option value="1" ${currentBorderWidth === '1' ? 'selected' : ''}>Thin (1px)</option>
                <option value="2" ${currentBorderWidth === '2' ? 'selected' : ''}>Normal (2px)</option>
                <option value="3" ${currentBorderWidth === '3' ? 'selected' : ''}>Medium (3px)</option>
                <option value="4" ${currentBorderWidth === '4' ? 'selected' : ''}>Thick (4px)</option>
                <option value="5" ${currentBorderWidth === '5' ? 'selected' : ''}>Very Thick (5px)</option>
            </select>
        </div>
    `;

    confirm_modal.message(
        'Edit Entity',
        dropdown,
        function() {
            const selectedColor = document.getElementById('entityColor').value;
            const selectedBorderWidth = document.getElementById('entityBorderWidth').value;
            
            // Apply the changes to the node
            node.borderColor = selectedColor;
            node.borderWidth = selectedBorderWidth;
            
            drawNetwork();
            saveState();
            
            // Exit entity edit mode
            recoloringEntityMode = false;
            document.getElementById('recolorEntity-btn').textContent = 'Recolor Entity';
            updateEditingModeVisual();
        },
        function() {
            confirm_modal.display(false);
        },
        {}
    );
}

// Add this function to create a legend
// function createParentNodeLegend() {
//     if (document.getElementById('parent-legend')) return; // Don't create if already exists

//     const legend = document.createElement('div');
//     legend.id = 'parent-legend';
//     legend.style.cssText = `
//         position: fixed;
//         bottom: 40px;
//         left: 10%;
//         transform: translateX(-50%);
//         background: rgba(255, 255, 255, 0.95);
//         border: 1px solid #ddd;
//         border-radius: 6px;
//         padding: 12px;
//         box-shadow: 0 2px 8px rgba(0,0,0,0.15);
//         font-size: 12px;
//         z-index: 1000;
//         max-width: 200px;
//     `;

//     legend.innerHTML = `
//         <div style="font-weight: bold; margin-bottom: 8px; color: #333;">Legend</div>
//         <div style="display: flex; align-items: center; margin-bottom: 4px;">
//             <div style="width: 16px; height: 16px; background: rgba(86, 140, 197, 0.94); border: 2px solid rgba(16, 90, 250, 0.4); border-radius: 50%; margin-right: 8px;"></div>
//             <span>Parent Node (has children)</span>
//         </div>
        
//     `;
//     // legend.innerHTML = `
//     //     <div style="font-weight: bold; margin-bottom: 8px; color: #333;">Legend</div>
//     //     <div style="display: flex; align-items: center; margin-bottom: 4px;">
//     //         <div style="width: 16px; height: 16px; background: rgba(0, 123, 255, 0.94); border: 2px solid rgba(16, 90, 250, 0.4); border-radius: 50%; margin-right: 8px;"></div>
//     //         <span>Parent Node (has children)</span>
//     //     </div>
//     //     <div style="display: flex; align-items: center;">
//     //         <div style="width: 16px; height: 16px; background: #829E8F; border-radius: 50%; margin-right: 8px;"></div>
//     //         <span>Regular Node</span>
//     //     </div>
//     // `;

//     document.body.appendChild(legend);

//     // Hide legend after 10 seconds
//     // setTimeout(() => {
//     //     if (legend && legend.parentNode) {
//     //         legend.style.opacity = '0.7';
//     //         setTimeout(() => {
//     //             if (legend && legend.parentNode) {
//     //                 legend.parentNode.removeChild(legend);
//     //             }
//     //         }, 2000);
//     //     }
//     // }, 8000);
// }


// Call this when drawing the network with parent nodes
function updateParentNodeIndicators() {
    const hasParentNodes = nodes.some(node => hasChildren(node.id));
    
    // if (hasParentNodes && !isViewMode) {
    //     createParentNodeLegend();
    // }
}

// Add this call at the end of drawNetwork function
// At the very end of the drawNetwork function, add:



function renameLink(event) {

    event.preventDefault();
    event.stopPropagation();
    const sourceId = event.target.getAttribute('data-source-id');
    const targetId = event.target.getAttribute('data-target-id');
    const link = links.find(l => l.sourceId === sourceId && l.targetId === targetId);

    if (!link) return;

    const linkTypes = [
        "Address",
        "Companies used",
        "Contacts",
        "Incident",
        "Insured",
        "Passengers",
        "Same company",
        "Third party",
        "Vehicle"
    ];

    

    const dropdown = `
        <div class="form-group mb-2">
            <label for="linkTypeRename"><strong>Select Link Type:</strong></label>
            <select class="form-control" id="linkTypeRename" onchange="toggleCustomInput()">
                <option value="">Enter node name</option>
                ${linkTypes.map(type => `<option value="${type}" ${link.name === type ? 'selected' : ''}>${type}</option>`).join('')}
                <option value="custom">Custom (enter your own)</option>
                <option value="no_name">--- No Name ---</option>
            </select>
        </div>
         <div class="row" style="display: flex; justify-content: center; margin-top: 10px;">
            <div id="error_message_node_name_link" class="error-message" style="color: red; font-weight: bold;"></div>
        </div>
        <div class="form-group mb-2" id="customInputGroup" style="display: ${linkTypes.includes(link.name) || !link.name ? 'none' : 'block'};">
            <label for="customLinkName"><strong>Custom Link Name:</strong></label>
            <input type="text" class="form-control" id="customLinkName" placeholder="Enter custom link name" value="${linkTypes.includes(link.name) || !link.name ? '' : link.name}">
        </div>
        <div class="row" style="display: flex; justify-content: center; margin-top: 10px;">
            <div id="error_message_node_name_custom" class="error-message" style="color: red; font-weight: bold;"></div>
        </div>
        <div class="form-group mb-2">
            <label for="linkColour"><strong>Select Link Colour:</strong></label>
            <select class="form-control" id="linkColour"">
                <option value="">Default - Grey</option>
                ${colours.map(colour => `<option value="${colour.value}" ${link.linkColor === colour.value ? 'selected' : ''}>${colour.name}</option>`).join('')}
            </select>
        </div>
        <div class="form-group mb-2">
            <label for="linklinestyles"><strong>Select Link Line Style:</strong></label>
            <select class="form-control" id="linklinestyles"">
                <option value="">Default - Solid</option>
                ${linestyles.map(style => `<option value="${style.value}" ${link.linkStyle === style.value ? 'selected' : ''}>${style.name}</option>`).join('')}
            </select>
        </div>
    `;

    window.toggleCustomInput = function() {
        const dropdown = document.getElementById('linkTypeRename');
        const customGroup = document.getElementById('customInputGroup');
        
        if (dropdown.value === 'custom') {
            customGroup.style.display = 'block';
            document.getElementById('customLinkName').focus();
        } else {
            customGroup.style.display = 'none';
        }
    };

    confirm_modal.message(
        'Edit Link',
        dropdown,
        function() {
            const selectedType = document.getElementById('linkTypeRename').value;
            const customName = document.getElementById('customLinkName').value.trim();
            const selectedColor = document.getElementById('linkColour').value;
            const selectedStyle = document.getElementById('linklinestyles').value;
            const errorMessageCustom = document.getElementById('error_message_node_name_custom')
            const errorMessage = document.getElementById('error_message_node_name_link')
            const dropdown = document.getElementById('linkTypeRename');
            const customNameInput = document.getElementById('customLinkName');
            
            let newLinkName = '';

            dropdown.addEventListener('change', function() {
                dropdown.style.border = '';
                errorMessage.textContent = '';

                customNameInput.style.border = '';
                errorMessageCustom.textContent = '';
            });
            customNameInput.addEventListener('input', function() {
                customNameInput.style.border = '';
                errorMessageCustom.textContent = '';
            });
            
            if (selectedType === 'custom') {

                if (!customName) {
 
                    errorMessage.textContent = '';
                    errorMessageCustom.textContent = 'Please enter a custom link name.';
                    customNameInput.style.border = '2px solid red';
                    confirm_modal.display(true);

                    return false; // Keep modal open
                }
                newLinkName = customName;
            } else if (selectedType) {

                    if (selectedType === 'no_name') {
                        newLinkName = '';
                    } else {
                        newLinkName = selectedType;
                    }
    
            } else {

                errorMessageCustom.textContent = '';
                dropdown.style.border = '2px solid red';
                errorMessage.textContent = 'Please select a link type or enter a custom name.';
                confirm_modal.display(true);
                return false;
            }
            
            link.name = newLinkName;
            if (selectedColor) link.linkColor = selectedColor;
            if (selectedStyle) link.linkStyle = selectedStyle;
            drawNetwork();
            saveState();
        },
        function() {
            confirm_modal.display(false);
        },
        {}
    );
}

function handleNodeClick(event) {

    // event.stopPropagation();
    if (activeNode) return;
    
    // Check if it's a right-click
    if (event.button === 2 || event.which === 3) {
        if (isViewMode) {
            // Right-click in view mode - show info
            const clickedNodeId = event.currentTarget.getAttribute('data-id');
            const node = nodes.find(n => n.id === clickedNodeId);
            if (node) {
                displayNodeInfo(node);
            }
        } else {
            // Right-click in design mode - show context menu
            const clickedNodeId = event.currentTarget.getAttribute('data-id');
            showContextMenu(event, clickedNodeId);
        }
        return; // Don't continue with left-click logic
    }
    
    // Left-click logic (existing code)
    if (isViewMode) {
        // Left-click in view mode - toggle children (only if node has children)
        const clickedNodeId = event.currentTarget.getAttribute('data-id');
        if (hasChildren(clickedNodeId)) {
            toggleNodeChildren(clickedNodeId);
        }
    } else if (recolouringBorderBoxMode) {
        recolourBorderBox(event);
    } else if (recoloringEntityMode) {
        recolorEntity(event);
    } else if (renamingMode) {
        renameNode(event);
    } else if (connectingMode) {
        handleConnectingMode(event);
    } //else {
    //     addNodeToNode(event);
    // }
}
function startDrag(event) {
    event.stopPropagation();
    
    // Don't start dragging if we're resizing or in special modes
    if (connectingMode || renamingMode || recoloringNodeMode || isResizing) {
        return;
    }
    
    // Don't drag if clicking on a resize handle
    if (event.target.classList.contains('resize-handle')) {
        return;
    }
    
    const target = event.currentTarget;
    const nodeId = target.getAttribute('data-id');
    const clickedNode = nodes.find(n => n.id === nodeId);
    
    if (!clickedNode) return;
    
    // Check if Shift key is pressed for multi-node moving
    if (event.shiftKey) {
        startMultiNodeDrag(event, clickedNode);
        return;
    }
    
    // Regular single node dragging (existing code)
    activeNode = clickedNode;
    
    if (activeNode) {
        const svgRect = svg.getBoundingClientRect();
        dragStartCoords.x = event.clientX - svgRect.left;
        dragStartCoords.y = event.clientY - svgRect.top;
        
        nodeStartPos.x = activeNode.x;
        nodeStartPos.y = activeNode.y;
        
        svg.addEventListener('mousemove', drag);
        svg.addEventListener('mouseup', endDrag);
        
        svg.style.cursor = 'grabbing';
    }
}

function drag(event) {
    // Don't do regular drag if multi-moving
    if (isMultiMoving) return;
    
    if (activeNode) {
        const svgRect = svg.getBoundingClientRect();
        const newX = event.clientX - svgRect.left;
        const newY = event.clientY - svgRect.top;
        
        const dx = newX - dragStartCoords.x;
        const dy = newY - dragStartCoords.y;
        
        let targetX = nodeStartPos.x + dx;
        let targetY = nodeStartPos.y + dy;
        
        // Apply snapping if enabled (you can add a toggle for this)
        const snapResult = calculateSnapping(targetX, targetY, activeNode.id);
        if (snapResult) {
            targetX = snapResult.x;
            targetY = snapResult.y;
            showSnapLines(snapResult.snapLines);
        } else {
            hideSnapLines();
        }
        
        activeNode.x = targetX;
        activeNode.y = targetY;
        
        drawNetwork();
    }
}

function endDrag() {
    // Don't do regular end drag if multi-moving
    if (isMultiMoving) return;
    
    activeNode = null;
    svg.removeEventListener('mousemove', drag);
    svg.removeEventListener('mouseup', endDrag);
    svg.style.cursor = 'grab';
    
    // Hide snap lines
    hideSnapLines();
    
    saveState();
}

function endMultiDrag() {
    if (!isMultiMoving) return;
    
    // Remove visual feedback
    multiMoveNodes.forEach(node => {
        const nodeElement = document.querySelector(`[data-id="${node.id}"]`);
        if (nodeElement) {
            nodeElement.style.opacity = '';
        }
    });
    
    // Clean up
    isMultiMoving = false;
    multiMoveNodes = [];
    multiMoveStartPositions = [];
    
    // Remove event listeners
    svg.removeEventListener('mousemove', multiDrag);
    svg.removeEventListener('mouseup', endMultiDrag);
    
    svg.style.cursor = 'grab';
    
    // Hide snap lines
    hideSnapLines();
    
    // Save state after moving
    saveState();
}

function startMultiNodeDrag(event, parentNode) {
    
    // Get all children of the parent node (recursive)
    const childrenIds = getNodeChildren(parentNode.id, true);
    
    // Include the parent node and all its children
    multiMoveNodes = [parentNode, ...nodes.filter(n => childrenIds.includes(n.id))];
    
    // Store starting positions for all nodes
    multiMoveStartPositions = multiMoveNodes.map(node => ({
        id: node.id,
        x: node.x,
        y: node.y
    }));
    
    // Set up drag coordinates
    const svgRect = svg.getBoundingClientRect();
    dragStartCoords.x = event.clientX - svgRect.left;
    dragStartCoords.y = event.clientY - svgRect.top;
    
    // Set multi-moving flag
    isMultiMoving = true;
    
    // Add event listeners for multi-drag
    svg.addEventListener('mousemove', multiDrag);
    svg.addEventListener('mouseup', endMultiDrag);
    
    svg.style.cursor = 'grabbing';
    
    // Visual feedback - highlight all nodes being moved
    multiMoveNodes.forEach(node => {
        const nodeElement = document.querySelector(`[data-id="${node.id}"]`);
        if (nodeElement) {
            nodeElement.style.opacity = '0.7';
        }
    });
}

function multiDrag(event) {
    if (!isMultiMoving || multiMoveNodes.length === 0) return;
    
    const svgRect = svg.getBoundingClientRect();
    const newX = event.clientX - svgRect.left;
    const newY = event.clientY - svgRect.top;
    
    // Calculate the delta from the start position
    const dx = newX - dragStartCoords.x;
    const dy = newY - dragStartCoords.y;
    
    // Calculate the primary node's new position (usually the first node in the array)
    const primaryNode = multiMoveNodes[0];
    const primaryStartPos = multiMoveStartPositions[0];
    let targetX = primaryStartPos.x + dx;
    let targetY = primaryStartPos.y + dy;
    
    // Apply snapping to the primary node
    const snapResult = calculateSnapping(targetX, targetY, primaryNode.id);
    if (snapResult) {
        // Calculate the snap offset
        const snapOffsetX = snapResult.x - targetX;
        const snapOffsetY = snapResult.y - targetY;
        
        // Apply the same snap offset to all nodes
        multiMoveNodes.forEach((node, index) => {
            const startPos = multiMoveStartPositions[index];
            node.x = startPos.x + dx + snapOffsetX;
            node.y = startPos.y + dy + snapOffsetY;
        });
        
        showSnapLines(snapResult.snapLines);
    } else {
        // No snapping - apply normal movement
        multiMoveNodes.forEach((node, index) => {
            const startPos = multiMoveStartPositions[index];
            node.x = startPos.x + dx;
            node.y = startPos.y + dy;
        });
        
        hideSnapLines();
    }
    
    drawNetwork();
}

function calculateSnapping(targetX, targetY, excludeNodeId) {
    let bestSnapX = null;
    let bestSnapY = null;
    let snapLinesData = [];
    let minXDistance = SNAP_THRESHOLD;
    let minYDistance = SNAP_THRESHOLD;
    
    // Get all other visible nodes (excluding the one being dragged)
    const otherNodes = nodes.filter(node => 
        node.id !== excludeNodeId && 
        isNodeVisible(node.id) && 
        node.type !== 'connector'
    );
    
    // Check horizontal and vertical alignment with each node
    otherNodes.forEach(node => {
        // Check horizontal alignment (same Y coordinate)
        const yDistance = Math.abs(targetY - node.y);
        if (yDistance < minYDistance) {
            minYDistance = yDistance;
            bestSnapY = node.y;
            snapLinesData = snapLinesData.filter(line => line.type !== 'horizontal');
            snapLinesData.push({
                type: 'horizontal',
                y: node.y,
                referenceNode: node
            });
        }
        
        // Check vertical alignment (same X coordinate)
        const xDistance = Math.abs(targetX - node.x);
        if (xDistance < minXDistance) {
            minXDistance = xDistance;
            bestSnapX = node.x;
            snapLinesData = snapLinesData.filter(line => line.type !== 'vertical');
            snapLinesData.push({
                type: 'vertical',
                x: node.x,
                referenceNode: node
            });
        }
    });
    
    // Return snap result if any snapping occurred
    if (bestSnapX !== null || bestSnapY !== null) {
        return {
            x: bestSnapX !== null ? bestSnapX : targetX,
            y: bestSnapY !== null ? bestSnapY : targetY,
            snapLines: snapLinesData
        };
    }
    
    return null;
}

function showSnapLines(snapLinesData) {
    hideSnapLines(); // Clear existing lines
    
    if (!snapLinesData || snapLinesData.length === 0) return;
    
    const svgRect = svg.getBoundingClientRect();
    
    snapLinesData.forEach(snapLine => {
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('class', 'snap-line');
        line.setAttribute('stroke', '#007bff');
        line.setAttribute('stroke-width', '2');
        line.setAttribute('stroke-dasharray', '5,5');
        line.setAttribute('opacity', '0.8');
        line.style.pointerEvents = 'none'; // Don't interfere with mouse events
        
        if (snapLine.type === 'horizontal') {
            // Horizontal line across the viewport
            line.setAttribute('x1', -5000); // Extend far beyond viewport
            line.setAttribute('y1', snapLine.y);
            line.setAttribute('x2', 5000);
            line.setAttribute('y2', snapLine.y);
        } else if (snapLine.type === 'vertical') {
            // Vertical line across the viewport
            line.setAttribute('x1', snapLine.x);
            line.setAttribute('y1', -5000); // Extend far beyond viewport
            line.setAttribute('x2', snapLine.x);
            line.setAttribute('y2', 5000);
        }
        
        // Add to snap lines array for later cleanup
        snapLines.push(line);
        
        // Add to the graph layer (behind nodes)
        graphLayer.insertBefore(line, graphLayer.firstChild);
    });
}

function hideSnapLines() {
    snapLines.forEach(line => {
        if (line.parentNode) {
            line.parentNode.removeChild(line);
        }
    });
    snapLines = [];
}

function endMultiDrag() {
    if (!isMultiMoving) return;
    
    // Remove visual feedback
    multiMoveNodes.forEach(node => {
        const nodeElement = document.querySelector(`[data-id="${node.id}"]`);
        if (nodeElement) {
            nodeElement.style.opacity = '';
        }
    });
    
    // Clean up
    isMultiMoving = false;
    multiMoveNodes = [];
    multiMoveStartPositions = [];
    
    // Remove event listeners
    svg.removeEventListener('mousemove', multiDrag);
    svg.removeEventListener('mouseup', endMultiDrag);
    
    svg.style.cursor = 'grab';
    
    // Save state after moving
    saveState();
}

// Get all children of a node (recursively)
function getNodeChildren(nodeId, recursive = true) {
    const children = [];
    const directChildren = links
        .filter(link => link.sourceId === nodeId)
        .map(link => link.targetId);
    
    children.push(...directChildren);
    
    if (recursive) {
        directChildren.forEach(childId => {
            children.push(...getNodeChildren(childId, true));
        });
    }
    
    return [...new Set(children)]; // Remove duplicates
}

// Check if a node has any children
function hasChildren(nodeId) {
    return links.some(link => link.sourceId === nodeId);
}

// Toggle visibility of node's children
function toggleNodeChildren(nodeId) {
    const node = nodes.find(n => n.id === nodeId);
    if (!node) {

        return;
    }
    
    if (!hasChildren(nodeId)) {

        return;
    }
    

    
    // Toggle the visibility state for this specific node's children
    node.childrenVisible = !node.childrenVisible;
    
  
    
    // Get all children (recursive) of THIS node only
    const children = getNodeChildren(nodeId, true);

    
    // Set visibility for all children based on the parent's childrenVisible state
    children.forEach(childId => {
        const childNode = nodes.find(n => n.id === childId);
        if (childNode) {

            childNode.visible = node.childrenVisible;
            
            // Also reset their childrenVisible state when hiding
            if (!node.childrenVisible) {
                childNode.childrenVisible = true; // Reset so they can be expanded again when parent is shown
            }
        }
    });
    

    nodes.forEach(n => {
    });
    
    drawNetwork();
    saveState();
}

// Check if a node should be visible

function isNodeVisible(nodeId) {
    const node = nodes.find(n => n.id === nodeId);
    if (!node) return false;
    
    // Check if this node has any parent (is it a child of another node?)
    const hasParent = links.some(link => link.targetId === nodeId);
    
    // If it's a root node (no parent), it's always visible
    if (!hasParent) {
        return true;
    }
    
    // For child nodes, check if their visibility is explicitly false
    // Default to visible (true) if the visible property doesn't exist or is not false
    if (node.hasOwnProperty('visible') && node.visible === false) {
        return false;
    }
    
    return true; // Default to visible for child nodes
}

function displayNodeInfo(node) {
    popupName.textContent = node.name;
    popupInfo.textContent = node.info;
    infoPopup.classList.remove('hidden');
}

function hideNodeInfo() {
    infoPopup.classList.add('hidden');
}

// function addNodeToNode(event) {
//     const clickedNodeId = event.currentTarget.getAttribute('data-id');
//     const parentNode = nodes.find(n => n.id === clickedNodeId);

//     if (parentNode) {
//         const content = `
//             <div class="form-group mb-3">
//             <input type="text" class="form-control mb-2" id="newNodeName" placeholder="Node Name (required)">
//             <input type="text" class="form-control mb-2" id="additionalNodeName" placeholder="Additional (optional)">
//             <select class="form-control mb-2" id="newNodeType" onchange="updateSizeOptions()">
//             <option value="">Select Node Type <strong>(required)</strong></option>
//             <option value="address">Address</option>
//             <option value="car">Car</option>
//             <option value="claim">Claim</option>
//             <option value="company">Company</option>
//             <option value="connector">Connector</option>
//             <option value="email">Email</option>
//             <option value="entity">Entity</option>
//             <option value="key_person">Key Person</option>
//             <option value="location">Location</option>
//             <option value="lorry">Lorry</option>
//             <option value="moped">Moped</option>
//             <option value="motorBike">Motor Bike</option>
//             <option value="person">Person</option>
//             <option value="policy">Policy</option>
//             <option value="suv">SUV</option>
//             <option value="telephone">Telephone</option>
//             <option value="van">Van</option>
//             </select>
//             <select class="form-control mb-2" id="newNodeSize">
//             <option value="">Default Size</option>
//             ${[3, 4, 5, 6, 7, 8, 9, 10].map(size => `<option value="${size}">Size ${size}</option>`).join('')}
//             </select>
//             <textarea class="form-control" id="newNodeInfo" rows="2" placeholder="Additional Information (optional)"></textarea>
//             <div class="row" style="display: flex; justify-content: center; margin-top: 10px;">
//                 <div id="error_message_add_node" class="error-message" style="color: red; font-weight: bold;"></div>
//             </div>
//             </div>`;

//             window.updateSizeOptions = function() {
//                 const nodeType = document.getElementById('newNodeType').value;
//                 const sizeSelect = document.getElementById('newNodeSize');
//                 const nameInput = document.getElementById('newNodeName');
//                 var input2Input = document.getElementById('additionalNodeName');
                
//                 // Store current values before making any changes
//                 const currentNameValue = nameInput.value;
//                 const currentAdditionalValue = input2Input.value;
                
//                 if (!nodeType) {
//                     sizeSelect.innerHTML = '<option value="">Default Size</option>' + 
//                         [3, 4, 5, 6, 7, 8, 9, 10].map(size => `<option value="${size}">Size ${size}</option>`).join('');
//                     nameInput.disabled = false;
//                     nameInput.style.backgroundColor = '';
//                     nameInput.placeholder = "Node Name (required)";
//                     input2Input.disabled = false;
//                     input2Input.style.backgroundColor = '';
//                     // Restore values
//                     nameInput.value = currentNameValue;
//                     input2Input.value = currentAdditionalValue;
//                     return;
//                 }
                
//                 const typeConfig = NODE_TYPES[nodeType] || NODE_TYPES.default;
//                 const defaultSize = typeConfig.defaultSize;
                
//                 sizeSelect.innerHTML = '<option value="">Default Size</option>' + 
//                     [3, 4, 5, 6, 7, 8, 9, 10].map(size => 
//                         `<option value="${size}">Size ${size}${size === defaultSize ? ' (default)' : ''}</option>`
//                     ).join('');

//                 // Handle connector type - disable both name inputs
//                 if (nodeType === 'connector') {
//                     nameInput.disabled = true;
//                     nameInput.style.backgroundColor = '#f5f5f5';
//                     nameInput.style.color = '#999';
//                     nameInput.value = '';
//                     nameInput.placeholder = "Connectors don't need names";
                    
//                     input2Input.disabled = true;
//                     input2Input.style.backgroundColor = '#f5f5f5';
//                     input2Input.style.color = '#999';
//                     input2Input.value = '';
//                     input2Input.placeholder = "Not applicable for connectors";
//                 } else {
//                     nameInput.disabled = false;
//                     nameInput.style.backgroundColor = '';
//                     nameInput.style.color = '';
//                     nameInput.placeholder = "Node Name (required)";
                    
//                     input2Input.disabled = false;
//                     input2Input.style.backgroundColor = '';
//                     input2Input.style.color = '';
//                     input2Input.placeholder = "Additional info (optional)";
                    
//                     // Restore the previous values for non-connector types
//                     nameInput.value = currentNameValue;
//                     input2Input.value = currentAdditionalValue;
//                 }
//             };

//         confirm_modal.message('Add New Node', content, function() {
//             const nodeName = document.getElementById('newNodeName').value.trim();
//             const input2 = document.getElementById('additionalNodeName').value.trim();
//             const nodeType = document.getElementById('newNodeType').value;
//             const nodeSize = document.getElementById('newNodeSize').value;
//             const nodeInfo = document.getElementById('newNodeInfo').value.trim();
//             const errorMessage = document.getElementById('error_message_add_node');
//             const nodeNameInput = document.getElementById('newNodeName')
//             const nodeTypeInput = document.getElementById('newNodeType')

//             nodeNameInput.addEventListener('input', function() {
//                 nodeNameInput.style.border = '';

//                 // errorMessageCustom.textContent = '';
//             });

//             nodeTypeInput.addEventListener('input', function() {

//                 nodeTypeInput.style.border = '';
//                 // errorMessageCustom.textContent = '';
//             });


//             // Special handling for connector nodes
//             if (nodeType === 'connector') {
//                 // For connectors, use empty name or a default connector name
//                 const finalNodeName = '';
//                 const typeConfig = NODE_TYPES[nodeType];
//                 const newX = parentNode.x + (Math.random() * 150 - 75);
//                 const newY = parentNode.y + (Math.random() * 150 - 75);

//                 createNode(
//                     finalNodeName,
//                     newX,
//                     newY,
//                     typeConfig.color,
//                     nodeSize ? parseInt(nodeSize) : typeConfig.defaultSize,
//                     nodeInfo,
//                     nodeType,
//                     parentNode.id
//                 );
//                 return; // Exit early for connectors
//             }

//             // Regular validation for non-connector nodes
//             if (!nodeName) {
//                 errorMessage.textContent = 'Node Name is required.';
//                 nodeNameInput.style.border = '2px solid red';
//                 confirm_modal.display(true);
//                 return false; // Keep modal open
//             }

//             if (!nodeType) {
//                 errorMessage.textContent = 'Node Type is required.';
//                 nodeTypeInput.style.border = '2px solid red';
//                 confirm_modal.display(true);
//                 return false; // Keep modal open
//             }

//             // Combine node name with additional info
//             let displayName = nodeName;
//             if (input2) {
//                 displayName = nodeName + '\n' + input2;
//             }

//             const typeConfig = NODE_TYPES[nodeType];
//             const newX = parentNode.x + (Math.random() * 150 - 75);
//             const newY = parentNode.y + (Math.random() * 150 - 75);



//             createNode(
//                 displayName,
//                 newX,
//                 newY,
//                 typeConfig.color,
//                 nodeSize ? parseInt(nodeSize) : typeConfig.defaultSize,
//                 nodeInfo,
//                 nodeType,
//                 parentNode.id
//             );
//         }, function() { confirm_modal.display(false); }, {});
//     }
// }


function deleteNode(event) {
    event.preventDefault();
    const target = event.currentTarget;
    const nodeIdToDelete = target.getAttribute('data-id');
    
    // Find the index of the node
    const nodeIndex = nodes.findIndex(node => node.id === nodeIdToDelete);
    
    // Prevent deletion if it's the master node (index 0)
    if (nodeIndex === 0) {
        message_modal.message("Error", "Cannot delete the master node.");
        return;
    }

    confirm_modal.message(
        'Delete Node?',
        'Are you sure you want to delete this node? This will also remove any connected links.',
        function() {
            nodes = nodes.filter(node => node.id !== nodeIdToDelete);
            links = links.filter(link => 
                link.sourceId !== nodeIdToDelete && link.targetId !== nodeIdToDelete
            );
            drawNetwork();
            saveState();
        },
        function() {
            confirm_modal.display(false);
        },
        {}
    );
}

function deleteLink(sourceId, targetId) {

    confirm_modal.message('Delete Link??', 'Are you sure you want to delete this link?', function(){ 

        links = links.filter(link => 
            !(link.sourceId === sourceId && link.targetId === targetId)
        );
        drawNetwork();
        saveState();
    }, function(){confirm_modal.display(false)},{});

}


let firstNodeToConnect = null;

function handleConnectingMode(event) {
    const clickedNodeId = event.currentTarget.getAttribute('data-id');
    
    if (multipleConnectMode) {
        // Handle multiple connect mode
        if (multipleConnectSourceNode === clickedNodeId) {
            message_modal.message("Error", "Cannot connect a node to itself.");
            return;
        }
        
        // Create connection immediately without modal
        links.push({
            sourceId: multipleConnectSourceNode,
            targetId: clickedNodeId,
            name: '', // No name for quick connections
            linkColor: '#666', // Default color
            linkStyle: 'solid' // Default style
        });
        
        drawNetwork();
        saveState();
        
        // Show brief confirmation
        const targetNode = nodes.find(n => n.id === clickedNodeId);
        const sourceNode = nodes.find(n => n.id === multipleConnectSourceNode);
        
        // Continue in multiple connect mode - don't reset
        return;
    }
    console.log(firstNodeToConnect);
    // Handle regular single connect mode (existing code)
    if (!firstNodeToConnect) {
        firstNodeToConnect = clickedNodeId;
        message_modal.message("Message", "First node selected. Now click the second node to connect.");
        console.log("First node to connect:", firstNodeToConnect);
    } else if (firstNodeToConnect === clickedNodeId) {
        message_modal.message("Error", "Cannot connect a node to itself. Please select a different node.");
        console.log("Attempted to connect node to itself.");
    } else {
        console.log("Second node selected:", clickedNodeId);
        // Show modal to select link type (existing code)
        const linkTypes = [
            "Address",
            "Companies used",
            "Contacts",
            "Incident",
            "Insured",
            "Passengers",
            "Same company",
            "Third party",
            "Vehicle"
        ];

        const dropdown = `
        <div class="form-group mb-2">
            <label for="linkTypeConnect"><strong>Select Link Type:</strong></label>
            <select class="form-control" id="linkTypeConnect" onchange="toggleCustomInputConnect()">
            <option value="">Enter Node Name</option>
            ${linkTypes.map(type => `<option value="${type}">${type}</option>`).join('')}
            <option value="custom">Custom (enter your own)</option>
            <option value="no_name">--- No Name ---</option>
            </select>
        </div>
        <div class="row" style="display: flex; justify-content: center; margin-top: 10px;">
            <div id="error_message_node_name" class="error-message" style="color: red; font-weight: bold;"></div>
        </div>
        <div class="form-group mb-2" id="customInputGroupConnect" style="display: none;">
            <label for="customLinkNameConnect"><strong>Custom Link Name:</strong></label>
            <input type="text" class="form-control" id="customLinkNameConnect" placeholder="Enter custom link name">
        </div>
        <div class="row" style="display: flex; justify-content: center; margin-top: 10px;">
            <div id="error_message_node_name_custom" class="error-message" style="color: red; font-weight: bold;"></div>
        </div>
        <div class="form-group mb-2">
            <label for="linkColourConnect"><strong>Select Link Colour:</strong></label>
            <select class="form-control" id="linkColourConnect">
            <option value="#666">Default Grey</option>
            ${colours.map(colour => `<option value="${colour.value}">${colour.name}</option>`).join('')}
            </select>
        </div>
        <div class="form-group mb-2">
            <label for="linkStyleConnect"><strong>Select Link Style:</strong></label>
            <select class="form-control" id="linkStyleConnect">
            <option value="solid">Solid</option>
            ${linestyles.map(style => `<option value="${style.value}">${style.name}</option>`).join('')}
            </select>
        </div>
        `;

        window.toggleCustomInputConnect = function() {
            const dropdown = document.getElementById('linkTypeConnect');
            const customGroup = document.getElementById('customInputGroupConnect');
            
            if (dropdown.value === 'custom') {
                customGroup.style.display = 'block';
                document.getElementById('customLinkNameConnect').focus();
            } else {
                customGroup.style.display = 'none';
            }
        };

        console.log(dropdown);

        confirm_modal.message(
            'Add Link',
            dropdown,
            function() {
                const selectedType = document.getElementById('linkTypeConnect').value;
                const customName = document.getElementById('customLinkNameConnect').value.trim();
                const selectedColor = document.getElementById('linkColourConnect').value;
                const selectedStyle = document.getElementById('linkStyleConnect').value;
                const errorMessageCustom = document.getElementById('error_message_node_name_custom')
                const errorMessage = document.getElementById('error_message_node_name')
                const dropdown = document.getElementById('linkTypeConnect');
                const customNameInput = document.getElementById('customLinkNameConnect');

                let newLinkName = '';

                dropdown.addEventListener('change', function() {
                    dropdown.style.border = '';
                    errorMessage.textContent = '';

                    customNameInput.style.border = '';
                    errorMessageCustom.textContent = '';
                });
                customNameInput.addEventListener('input', function() {
                    customNameInput.style.border = '';
                    errorMessageCustom.textContent = '';
                });
                
                if (selectedType === 'custom') {

                    if (!customName) {
     
                        errorMessage.textContent = '';
                        errorMessageCustom.textContent = 'Please enter a custom link name.';
                        customNameInput.style.border = '2px solid red';
                        confirm_modal.display(true);

                        return false; // Keep modal open
                    }
                    newLinkName = customName;
                } else if (selectedType) {

                        if (selectedType === 'no_name') {
                            newLinkName = '';
                        } else {
                            newLinkName = selectedType;
                        }
        
                } else {

                    errorMessageCustom.textContent = '';
                    dropdown.style.border = '2px solid red';
                    errorMessage.textContent = 'Please select a link type or enter a custom name.';
                    confirm_modal.display(true);
                    return false;
                }
                
                links.push({
                    sourceId: firstNodeToConnect,
                    targetId: clickedNodeId,
                    name: newLinkName,
                    linkColor: selectedColor || '#666',
                    linkStyle: selectedStyle || 'solid'
                });
                
                drawNetwork();
                connectingMode = false;
                connectBtn.textContent = 'Connect Nodes';
                firstNodeToConnect = null;
                saveState();
                updateEditingModeVisual()
            },
            function() {
                confirm_modal.display(false);
            },
            {}
        );
    }
}


// function recolorNode(event) {
//     const nodeId = event.currentTarget.getAttribute('data-id');
//     const node = nodes.find(n => n.id === nodeId);
//     if (node) {
//         node.color = nodeColorInput.value;
//         drawNetwork();
//         saveState();
//     }
//     recoloringNodeMode = false;
//     recolorNodeBtn.textContent = 'Recolor Node';
// }


function formatDateForInput(dateStr) {
    const [day, month, year] = dateStr.split('/');
    return `${year}-${month}-${day}`;
}

function formatDateForDisplay(dateStr) {
    const [year, month, day] = dateStr.split('-');
    return `${day}/${month}/${year}`;
}


function renameNode(event) {

    const nodeIdToRename = event.currentTarget.getAttribute('data-id');
    const nodeToRename = nodes.find(n => n.id === nodeIdToRename);
    const nodeIsParent = hasChildren(nodeIdToRename);

    
    if (nodeToRename.type === 'person' || nodeToRename.type === 'key_person') {
        var [input1, input2, input3] = nodeToRename.name.split('\n');
        input1 = input1.split(': ')[1]
        input2 = input2 ? input2.split(': ')[1] : '';
        input3 = input3 ? input3.split(': ')[1] : '';

        input3 = input3 ? formatDateForInput(input3) : undefined;
        
        var notes = nodeToRename.info;
    }
    if (nodeToRename.type === 'claim' ) {

        var [input1, input2] = nodeToRename.name.split('\n');
        input1 = input1.split(': ')[1]
        input2 = input2 ? input2.split(': ')[1] : '';
       
        input2 = input2 ? formatDateForInput(input2) : undefined;
        var [time,circs,loaction,notes] = nodeToRename.info.split('\n');
        time = time ? time.split(': ')[1] : '';
        circs = circs ? circs.split(': ')[1] : '';
        loaction = loaction ? loaction.split(': ')[1] : '';
        notes = notes ? notes.split(': ')[1] : '';

    }

    if (nodeToRename.type === 'policy' ) {

        var [provider, policyNumber, type] = nodeToRename.name.split('\n');
        provider = provider?.split(': ')[1];
        policyNumber = policyNumber?.split(': ')[1];
        type = type?.split(': ')[1];

        var [brand, startDate, endtDate, status, notes] = nodeToRename.info.split('\n');

        brand = brand?.split(': ')[1];
        startDate = startDate?.split(': ')[1];
        startDate = startDate ? formatDateForInput(startDate) : undefined;
        endtDate = endtDate?.split(': ')[1];
        endtDate = endtDate ? formatDateForInput(endtDate) : undefined;
        status = status?.split(': ')[1];
        notes = notes?.split(': ')[1];

    }

    if (nodeToRename.type === 'telephone' ) {

        var [provider, status, IPAddress, deviceID, notes] = nodeToRename.info.split('\n');
        console.log(nodeToRename.info);
        provider = provider ? provider.split(': ')[1] : '';
        status = status ? status.split(': ')[1] : '';
        IPAddress = IPAddress ? IPAddress.split(': ')[1] : '';
        deviceID = deviceID ? deviceID.split(': ')[1] : '';
        notes = notes ? notes.split(': ')[1] : '';

    }

    if (nodeToRename.type === 'location' ) {

        var [address, city, postcode] = nodeToRename.name.split('\n');
        address = address ? address.split(': ')[1] : '';
        city = city ? city.split(': ')[1] : '';
        postcode = postcode ? postcode.split(': ')[1] : '';

        var [relevance, mapLink, notes] = nodeToRename.info.split('\n');

        relevance = relevance ? relevance.split(': ')[1] : '';
        mapLink = mapLink ? mapLink.split(': ')[1] : '';
        notes = notes ? notes.split(': ')[1] : '';
    }

    if (nodeToRename.type === 'address' ) {

        var [address, city, postcode] = nodeToRename.name.split('\n');
        address = address ? address.split(': ')[1] : '';
        city = city ? city.split(': ')[1] : '';
        postcode = postcode ? postcode.split(': ')[1] : '';

        console.log(nodeToRename.info);

        var [mapLink, notes] = nodeToRename.info.split('\n');
        mapLink = mapLink ? mapLink.split(': ')[1] : '';
        notes = notes ? notes.split(': ')[1] : '';
    }

    if (nodeToRename.type === 'company' ) {

        var [companyName, companyNumber, ] = nodeToRename.name.split('\n');
        companyName = companyName ? companyName.split(': ')[1] : '';
        companyNumber = companyNumber ? companyNumber.split(': ')[1] : '';

        var [companyRole, companyAddress,  companyCity, companyPostcode, companyWebsiteLink, companyMapLink, notes] = nodeToRename.info.split('\n');
        companyAddress = companyAddress ? companyAddress.split(': ')[1] : '';
        companyRole = companyRole ? companyRole.split(': ')[1] : '';
        companyCity = companyCity ? companyCity.split(': ')[1] : '';
        companyPostcode = companyPostcode ? companyPostcode.split(': ')[1] : '';
        companyWebsiteLink = companyWebsiteLink ? companyWebsiteLink.split(': ')[1] : '';
        companyMapLink = companyMapLink ? companyMapLink.split(': ')[1] : '';
        notes = notes ? notes.split(': ')[1] : '';
    }

    var typesOfVehicle = ['car','car_red','car_amber','moped', 'moped_red','moped_amber','motorBike','motorBike_red','motorBike_amber', 'suv','suv_red','suv_amber', 'van', 'van_red','van_amber', 'lorry','lorry_red','lorry_amber'];
    var typesLV = ['van', 'van_red','van_amber', 'lorry','lorry_red','lorry_amber'];
    if (typesOfVehicle.includes(nodeToRename.type)) {

        var [ccmsRegistration, ccmsMake, ccmsModel] = nodeToRename.name.split('\n');
        ccmsRegistration = ccmsRegistration.split(': ')[1];
        ccmsMake = ccmsMake ? ccmsMake.split(': ')[1] : '';
        ccmsModel = ccmsModel ? ccmsModel.split(': ')[1] : '';
       
        var [ccmsPreviousOwner, ccmsCurrentOwner, ccmsv5IssueDate, ccmsHPIMIAFTR, ccmsSpecialSelect, notes] = nodeToRename.info.split('\n');
        ccmsPreviousOwner = ccmsPreviousOwner ? ccmsPreviousOwner.split(': ')[1] : '';
        ccmsCurrentOwner = ccmsCurrentOwner ? ccmsCurrentOwner.split(': ')[1] : '';
        ccmsv5IssueDate = ccmsv5IssueDate ? ccmsv5IssueDate.split(': ')[1] : '';
        ccmsv5IssueDate = ccmsv5IssueDate ? formatDateForInput(ccmsv5IssueDate) : undefined;
        ccmsHPIMIAFTR = ccmsHPIMIAFTR ? ccmsHPIMIAFTR.split(': ')[1] : '';
        ccmsSpecialSelect = ccmsSpecialSelect ? ccmsSpecialSelect.split(': ')[1] : '';
        notes = notes ? notes.split(': ')[1] : '';

        console.log(ccmsPreviousOwner,ccmsCurrentOwner, ccmsv5IssueDate, ccmsHPIMIAFTR, ccmsSpecialSelect, notes);
    }

    if (nodeToRename.type === 'operation' ) {

        var [operationName] = nodeToRename.name.split('\n');
        operationName = operationName ? operationName.split(': ')[1] : '';
        
    }
    let modalContent = '';

    var textPerson = ` 
            <div id="personInputs" style="display: block;">
                <div class="form-group mb-2">
                    <label for="newNodeName"><strong>Role:</strong></label>
                    <input type="text" class="form-control" id="personRole"  placeholder="Role" value="${input1 || ''}">
                </div>

                <div class="form-group mb-2">
                    <label for="input2"><strong>Name: <span style="color:red">*</span></strong></label>
                    <input type="text" class="form-control" id="newNodeName" placeholder="Name (Required)" value="${input2 || ''}">
                </div>
                <div class="row" style="display: flex; justify-content: center; margin-top: 10px;">
                    <div id="error_message_node_name" class="error-message" style="color: red; font-weight: bold;"></div>
                </div>
                <div class="form-group mb-2">
                    <label for="input3"><strong>DOB:</strong></label>
                    <input type="date" class="form-control" id="input3" value="${input3 || ''}">
                </div>
                <div class="form-group mb-2">
                    <label for="newNodeInfo"><strong>Node Info:</strong></label>
                    <textarea class="form-control" id="newNodeInfo" rows="3">${notes || ''}</textarea>
                </div>
            </div>`

    var textClaim = ` 
            <div id="personInputs" style="display: block;">
                <div class="form-group mb-2">
                    <label for="newNodeName"><strong>Claim Number: <span style="color:red">*</span></strong></label>
                    <input type="text" class="form-control" id="newNodeName"  placeholder="Claim Number (required)" value="${input1 || ''}">
                </div>
                <div class="row" style="display: flex; justify-content: center; margin-top: 10px;">
                    <div id="error_message_node_name" class="error-message" style="color: red; font-weight: bold;"></div>
                </div>
                <div class="form-group mb-2">
                    <label for="input2"><strong>DoL: <span style="color:red">*</span></strong></label>
                    <input type="Date" class="form-control" id="claimDol" placeholder="Dol (Required)" value="${input2 || ''}">
                </div>
                <div class="row" style="display: flex; justify-content: center; margin-top: 10px;">
                    <div id="error_message_claimDol" class="error-message" style="color: red; font-weight: bold;"></div>
                </div>
                <div class="form-group mb-2">
                    <label for="claimTime"><strong>Time:</strong></label>
                    <input type="time" class="form-control compulsory" id="claimTime" value="${time || ''}">
                </div>
                <div class="form-group mb-2">
                    <label for="claimCircs"><strong>Circs:</strong></label>
                    <input type="text" class="form-control compulsory" placeholder="Circs" id="claimCircs" value="${circs || ''}">
                </div>
                <div class="form-group mb-2">
                    <label for="claimLocation"><strong>Location</strong></label>
                    <input type="text" class="form-control compulsory" placeholder="Location" id="claimLocation" value="${loaction || ''}">
                </div>
                <div class="form-group mb-2">
                    <label for="newNodeInfo"><strong>Node Info:</strong></label>
                    <textarea class="form-control" id="newNodeInfo" rows="3">${notes || ''}</textarea>
                </div>`
        
    var textPolicy = ` 
        <div id="policyInputs" style="display: block;">
            <div class="form-group mb-2">
                <label for="newNodeName"><strong>Provider:</strong></label>
                <input type="text" class="form-control" id="policyProvider"  placeholder="Provider" value="${provider || ''}">
            </div>
            <div class="row" style="display: flex; justify-content: center; margin-top: 10px;">
                <div id="error_message_node_name" class="error-message" style="color: red; font-weight: bold;"></div>
            </div>

            <div class="form-group mb-2">
                <label for="claimTime"><strong>Policy Number:</strong></label>
                <input type="text" class="form-control " placeholder="Time" id="policyNumber" value="${policyNumber || ''}">
            </div>
             <div class="form-group mb-2">
                <label for="claimCircs"><strong>Brand:</strong></label>
                <input type="text" class="form-control" placeholder="Brand" id="brand" value="${brand || ''}">
            </div>
            <div class="form-group mb-2">
                <label for="input2"><strong>Start Date:</strong></label>
                <input type="Date" class="form-control"  placeholder="Start Date" id='startDate' value="${startDate || ''}">
            </div>
            <div class="form-group mb-2">
                <label for="input2"><strong>End Date:</strong></label>
                <input type="Date" class="form-control"  placeholder="End date" id='endDate' value="${endtDate || ''}">
            </div>
            <div class="form-group mb-2">
                <label for="claimCircs"><strong>Status:</strong></label>
                <input type="text" class="form-control compulsory" placeholder="Status" id="status" value="${status || ''}">
            </div>
            <div class="form-group mb-2" ">
                <label for="type"><strong>Type:</strong></label>
                <select class="form-control" id="type">
                    <option value="">Default - Personal</option>
                    ${Object.values(policyTypes).map(policy => `<option value="${policy.value}" ${type === policy.name ? 'selected' : ''}>${policy.name}</option>`).join('')}
                </select>
            </div>
            <div class="form-group mb-2">
                <label for="newNodeInfo"><strong>Node Info:</strong></label>
                <textarea class="form-control" id="newNodeInfo" rows="3">${notes || ''}</textarea>
            </div>`

    var textEmail = ` 
        <div id="emailInputs" style="display: block;">
            <div class="form-group mb-2">
                <label for="newNodeName"><strong>Email: <span style="color:red">*</span></strong></label>
                <input type="text" class="form-control" id="newNodeName"  placeholder="Email (required)" value="${nodeToRename.name || ''}">
            </div>
            <div class="row" style="display: flex; justify-content: center; margin-top: 10px;">
                <div id="error_message_node_name" class="error-message" style="color: red; font-weight: bold;"></div>
            </div>

            <div class="form-group mb-2">
                <label for="newNodeInfo"><strong>Node Info:</strong></label>
                <textarea class="form-control" id="newNodeInfo" rows="3">${nodeToRename.info || ''}</textarea>
            </div>
        </div>`

    var textPhone = ` 
        <div id="personInputs" style="display: block;">
            <div class="form-group mb-2">
                <label for="newNodeName"><strong>Number: <span style="color:red">*</span></strong></label>
                <input type="text" class="form-control" id="newNodeName"  placeholder="Number (required)" value="${nodeToRename.name  || ''}">
            </div>
            <div class="row" style="display: flex; justify-content: center; margin-top: 10px;">
                <div id="error_message_node_name" class="error-message" style="color: red; font-weight: bold;"></div>
            </div>

            <div class="form-group mb-2">
                <label for="phoneProvider"><strong>Provider:</strong></label>
                <input type="text" class="form-control" id="phoneProvider" placeholder="Provider" value="${provider || ''}">
            </div>
            <div class="form-group mb-2">
                <label for="phoneStatus"><strong>Status:</strong></label>
                <input type="text" class="form-control" id="phoneStatus" placeholder="Status" value="${status || ''}">
            </div>
            <div class="form-group mb-2">
                <label for="IPAddress"><strong>IP address:</strong></label>
                <input type="text" class="form-control" id="IPAddress" placeholder="IP Address" value="${IPAddress || ''}">
            </div>
            <div class="form-group mb-2">
                <label for="deviceID"><strong>Device ID:</strong></label>
                <input type="text" class="form-control" id="deviceID" placeholder="Device ID" value="${deviceID || ''}">
            </div>
            <div class="form-group mb-2">
                <label for="newNodeInfo"><strong>Node Info:</strong></label>
                <textarea class="form-control" id="newNodeInfo" rows="3">${notes || ''}</textarea>
            </div>
        </div>`

    var textLocation = ` 
        <div id="personInputs" style="display: block;">
            <div class="form-group mb-2">
                <label for="locationRelevance"><strong>Relevance:</strong></label>
                <input type="text" class="form-control" id="locationRelevance" placeholder="Relevance" value="${relevance  || ''}">
            </div>
            <div class="form-group mb-2">
                <label for="locationAddress"><strong>Address:</strong></label>
                <input type="text" class="form-control" id="locationAddress" placeholder="Address" value="${address || ''}">
            </div>
            <div class="form-group mb-2">
                <label for="locationCity"><strong>City:</strong></label>
                <input type="text" class="form-control" id="locationCity" placeholder="City" value="${city || ''}">
            </div>
            <div class="form-group mb-2">
                <label for="locationPostcode"><strong>Postcode:</strong></label>
                <input type="text" class="form-control" id="locationPostcode" placeholder="Postcode" value="${postcode || ''}">
            </div>
            <div class="form-group mb-2">
                <label for="locationMapLink"><strong>Map Link:</strong></label>
                <input type="text" class="form-control" id="locationMapLink" placeholder="Map Link" value="${mapLink || ''}">
            </div>
            <div class="form-group mb-2">
                <label for="newNodeInfo"><strong>Node Info:</strong></label>
                <textarea class="form-control" id="newNodeInfo" rows="3">${notes || ''}</textarea>
            </div>
        </div>`

    var textAddress = ` 
    <div id="personInputs" style="display: block;">
        <div class="form-group mb-2">
            <label for="addressAddress"><strong>Address:</strong></label>
            <input type="text" class="form-control" id="addressAddress" placeholder="Address" value="${address  || ''}">
        </div>
        <div class="form-group mb-2">
            <label for="addressCity"><strong>City:</strong></label>
            <input type="text" class="form-control" id="addressCity" placeholder="City" value="${city || ''}">
        </div>
        <div class="form-group mb-2">
            <label for="addressPostcode"><strong>Postcode:</strong></label>
            <input type="text" class="form-control" id="addressPostcode" placeholder="Postcode" value="${postcode || ''}">
        </div>
        <div class="form-group mb-2">
            <label for="addressMapLink"><strong>Map Link:</strong></label>
            <input type="text" class="form-control" id="addressMapLink" placeholder="Map Link" value="${mapLink || ''}">
        </div>
        <div class="form-group mb-2">
            <label for="newNodeInfo"><strong>Node Info:</strong></label>
            <textarea class="form-control" id="newNodeInfo" rows="3">${notes || ''}</textarea>
        </div>
    </div>`

    var textCompany = ` 
        <div id="personInputs" style="display: block;">
            <div class="form-group mb-2">
                <label for="newNodeName"><strong>Role:</strong></label>
                <input type="text" class="form-control" id="companyRole" placeholder="Role" value="${companyRole  || ''}">
            </div>
            <div class="form-group mb-2">
                <label for="input2"><strong>Name <span style="color:red">*</span><strong></label>
                <input type="text" class="form-control" id="newNodeName" placeholder="Name (Required)" value="${companyName || ''}">
            </div>
            <div class="row" style="display: flex; justify-content: center; margin-top: 10px;">
                <div id="error_message_node_name" class="error-message" style="color: red; font-weight: bold;"></div>
            </div>
            <div class="form-group mb-2">
                <label for="newNodeName"><strong>Company Number:</strong></label>
                <input type="text" class="form-control" id="companyNumber" placeholder="Company Number" value="${companyNumber  || ''}">
            </div>
            <div class="form-group mb-2">
                <label for="newNodeName"><strong>Address:</strong></label>
                <input type="text" class="form-control" id="companyAddress" placeholder="Address" value="${companyAddress  || ''}">
            </div>
            <div class="form-group mb-2">
                <label for="input2"><strong>City:</strong></label>
                <input type="text" class="form-control" id="companyCity" placeholder="City" value="${companyCity || ''}">
            </div>
            <div class="form-group mb-2">
                <label for="input3"><strong>Postcode:</strong></label>
                <input type="text" class="form-control" id="companyPostcode" placeholder="Postcode" value="${companyPostcode || ''}">
            </div>
            <div class="form-group mb-2">
                <label for="input3"><strong>Website Link:</strong></label>
                <input type="text" class="form-control" id="companyWebsiteLink" placeholder="Website Link" value="${companyWebsiteLink || ''}">
            </div>
            <div class="form-group mb-2">
                <label for="input3"><strong>Map Link:</strong></label>
                <input type="text" class="form-control" id="companyMapLink" placeholder="Map Link" value="${companyMapLink || ''}">
            </div>
            <div class="form-group mb-2">
                <label for="newNodeInfo"><strong>Node Info:</strong></label>
                <textarea class="form-control" id="newNodeInfo" rows="3">${notes || ''}</textarea>
            </div>
        </div>`

    var textCMMS = ` 
        <div id="personInputs" style="display: block;">
            <div class="form-group mb-2">
                <label for="newNodeName"><strong>Registration: <span style="color:red">*</span></strong></label>
                <input type="text" class="form-control" id="newNodeName" placeholder="Registration (Required)" value="${ccmsRegistration  || ''}">
            </div>
            <div class="row" style="display: flex; justify-content: center; margin-top: 10px;">
                <div id="error_message_node_name" class="error-message" style="color: red; font-weight: bold;"></div>
            </div>

            <div class="form-group mb-2">
                <label for="ccmsMake"><strong>Make:</strong></label>
                <input type="text" class="form-control" id="ccmsMake" placeholder="Make" value="${ccmsMake || ''}">
            </div>
            <div class="form-group mb-2">
                <label for="ccmsModel"><strong>Model:</strong></label>quit
                <input type="text" class="form-control" id="ccmsModel" placeholder="Model" value="${ccmsModel || ''}">
            </div>
            <div class="form-group mb-2">
                <label for="ccmsPreviousOwner"><strong>Previous Owners:</strong></label>
                <input type="text" class="form-control" id="ccmsPreviousOwner" placeholder="Previous Owners" value="${ccmsPreviousOwner || ''}">
            </div>
            <div class="form-group mb-2">
                <label for="ccmsCurrentOwner"><strong>Current Keepers/Owners:</strong></label>
                <input type="text" class="form-control" id="ccmsCurrentOwner" placeholder="Current Keepers/Owners" value="${ccmsCurrentOwner || ''}">
            </div>
            <div class="form-group mb-2">
                <label for="IssueDate"><strong>Latest V5 issued:</strong></label>
                <input type="Date" class="form-control" id='IssueDate' value="${ccmsv5IssueDate || ''}">
            </div>
            <div class="form-group mb-2">
                <label for="ccmsHPIMIAFTR"><strong>HPI/MIAFTR Markers:</strong></label>
                <input type="text" class="form-control" id="ccmsHPIMIAFTR" placeholder="HPI/MIAFTR Markers:" value="${ccmsHPIMIAFTR || ''}">
            </div>
            <div class="form-group mb-2">
                <label for="ccmsSpecialSelect"><strong>Special Attributes:</strong></label>
                <select class="form-control" id="ccmsSpecialSelect" multiple>
                    ${(typesLV.includes(nodeToRename.type) ? lvSpecial : ccmsSpecial).map(special => `<option value="${special.value}">${special.name}</option>`).join('')}
                </select>
                <div id="ccmsSpecialSelect_cards" style="margin-top: 5px; display: flex; flex-wrap: wrap; gap: 5px;"></div>
            </div>
            <div class="form-group mb-2">
                <label for="newNodeInfo"><strong>Node Info:</strong></label>
                <textarea class="form-control" id="newNodeInfo" rows="3">${notes || ''}</textarea>
            </div>
        </div>`;

        var textOperation = ` 
        <div id="operationInputs" style="display: block;">
            <div class="form-group mb-2">
                <label for="newNodeName"><strong>Name: <span style="color:red">*</span></strong></label>
                <input type="text" class="form-control" id="newNodeName"  placeholder="Name (required)" value="${operationName || ''}">
            </div>
            <div class="row" style="display: flex; justify-content: center; margin-top: 10px;">
                <div id="error_message_node_name" class="error-message" style="color: red; font-weight: bold;"></div>
            </div>

            <div class="form-group mb-2">
                <label for="newNodeInfo"><strong>Node Info:</strong></label>
                <textarea class="form-control" id="newNodeInfo" rows="3">${nodeToRename.info || ''}</textarea>
            </div>
        </div>`

    var textSelection = [
        { type: "person", text: textPerson },
        { type: "key_person", text: textPerson },
        { type: "policy", text: textPolicy },
        { type: "email", text: textEmail },
        { type: "telephone", text: textPhone },
        { type: "company", text: textCompany },
        { type: "location", text: textLocation },
        { type: "claim", text: textClaim },
        { type: "address", text: textAddress },
        { type: "car", text: textCMMS },
        { type: "moped", text: textCMMS },
        { type: "motorBike", text: textCMMS },
        { type: "suv", text: textCMMS },
        { type: "car_amber", text: textCMMS },
        { type: "car_red", text: textCMMS },
        { type: "moped_amber", text: textCMMS },
        { type: "moped_red", text: textCMMS },
        { type: "motorBike_amber", text: textCMMS },
        { type: "motorBike_red", text: textCMMS },
        { type: "suv_amber", text: textCMMS },
        { type: "suv_red", text: textCMMS },
        { type: "van", text: textCMMS },
        { type: "van_amber", text: textCMMS },
        { type: "van_red", text: textCMMS },
        { type: "lorry", text: textCMMS },
        { type: "lorry_amber", text: textCMMS },
        { type: "lorry_red", text: textCMMS },
        { type: "operation", text: textOperation },

    ]
      
    if (nodeToRename) {


        modalContent = `          
            <div class="form-group mb-2">
                <label for="newNodeSize"><strong>Node Size:</strong></label>
                <select class="form-control mb-2" id="newNodeSize">
                    <option value="">Default Size</option>
                    ${[3, 4, 5, 6, 7, 8, 9, 10].map(size => `<option value="${size}" ${size === nodeToRename.size ? 'selected' : ''}>Size ${size}</option>`).join('')}
                </select>
            </div>
            <div class="form-group mb-2" style="display: ${nodeIsParent ? 'block' : 'none'};">
                <label for="hazeColour"><strong>Select Haze Colour:</strong></label>
                <select class="form-control" id="hazeColour">
                    <option value="">Default - Blue</option>
                    ${Object.values(hazeColours).map(colour => `<option value="${colour.value}" ${nodeToRename.hazeCssStyle === colour.cssStyle ? 'selected' : ''}>${colour.name}</option>`).join('')}
                </select>
            </div>
            <div class="form-group mb-2">
                <label for="textColour"><strong>Select Text Colour:</strong></label>
                <select class="form-control" id="textColour">
                    <option value="">Default - Black</option>
                    ${Object.values(colours).map(colour => `<option value="${colour.value}" ${nodeToRename.textColour === colour.value ? 'selected' : ''}>${colour.name}</option>`).join('')}
                </select>
            </div>`
            
        var newtext = textSelection.find(selection => selection.type === nodeToRename.type)?.text + modalContent;

        confirm_modal.message(
            'Edit Node',
            newtext,
            function() {

                const sizeSelect = document.getElementById('newNodeSize');
                const hazeColour = document.getElementById('hazeColour').value;
                const errorMessage = document.getElementById('error_message_node_name')
                const textColour = document.getElementById('textColour').value;
                var newName = ''
                var newNameInput = ''

                if(nodeToRename.type !== 'policy' && nodeToRename.type !== 'address' && nodeToRename.type !== 'location'){
                    newName = document.getElementById('newNodeName').value.trim();
                    newNameInput = document.getElementById('newNodeName')

                    newNameInput.addEventListener('input', function() {
                    newNameInput.style.border = '';
                    errorMessage.textContent = '';
                    })

                    if (!newName) {
                        errorMessage.textContent = '';
                        errorMessage.textContent = 'Node name is required.';
                        newNameInput.style.border = '2px solid red';
                        newNameInput.focus();
    
                        confirm_modal.display(true)
                        return false; // Keep modal open
                    }
                }  

                
                
                if (nodeIsParent) {
                    const selectedHaze = Object.values(hazeColours).find(haze => haze.value === hazeColour);
                    nodeToRename.hazeColour = hazeColour;
                    nodeToRename.hazeCssStyle = selectedHaze ? selectedHaze.cssStyle : null;
                }

                nodeToRename.textColour = textColour || 'black';                

                let finalName = newName;
                if (nodeToRename.type === 'person' || nodeToRename.type === 'key_person') {

                    var input3Value = document.getElementById('input3').value.trim();
                    var newInfo = document.getElementById('newNodeInfo').value.trim();
                    var personRole = document.getElementById('personRole').value.trim();

                    finalName = `Role: ${personRole}\nName: ${newName}${input3Value ? `\nDOB: ${formatDateForDisplay(input3Value)}` : ''}`;

                }
                if (nodeToRename.type === 'claim') {
                    var claimTime = document.getElementById('claimTime').value.trim();
                    var claimCircs = document.getElementById('claimCircs').value.trim();
                    var claimLocation = document.getElementById('claimLocation').value.trim();
                    var notesClaim = document.getElementById('newNodeInfo').value.trim();
                    const claimDol = document.getElementById('claimDol').value.trim();

                    var newInfo = `Time: ${claimTime}\nCircs: ${claimCircs}\nLocation: ${claimLocation}\nNotes: ${notesClaim}`;

                    finalName = `Claim Number: ${newName}${claimDol ? `\nDoL: ${formatDateForDisplay(claimDol)}` : ''}`;
                
                    var errorMessageDol = document.getElementById('error_message_claimDol')
                    var DoLInput = document.getElementById('claimDol')
                    
                    DoLInput.addEventListener('input', function() {
                        DoLInput.style.border = '';
                        DoLInput.textContent = '';
                        });

                    if (!claimDol) {
                        
                        errorMessageDol.textContent = '';
                        errorMessageDol.textContent = 'Dol is required.';
                        DoLInput.style.border = '2px solid red';
                        DoLInput.focus();
    
                        confirm_modal.display(true)
                        return false; // Keep modal open
                    }
                }
                if (nodeToRename.type === 'policy') {
                    var policyNumber = document.getElementById('policyNumber').value.trim();
                    var brand = document.getElementById('brand').value.trim();
                    var startDate = document.getElementById('startDate').value
                    var endtDate = document.getElementById('endDate').value
                    var status = document.getElementById('status').value.trim();
                    var type = document.getElementById('type').value;   
                    var notesPolicy = document.getElementById('newNodeInfo').value.trim();
                    var provider = document.getElementById('policyProvider').value.trim();

                    finalName = `Provider: ${provider}\nPolicy Number: ${policyNumber}${type ? `\nType: ${type}` : ''}`;

                    var newInfo = `Brand: ${brand}\nStart Date: ${startDate ? formatDateForDisplay(startDate) : ''}\nEnd Date: ${endtDate ? formatDateForDisplay(endtDate) : ''}\nStatus: ${status}\nNotes: ${notesPolicy}`;
                }
                if (nodeToRename.type === 'email') {
                    var newInfo = document.getElementById('newNodeInfo').value.trim();
                    finalName = newName
                }
                if (nodeToRename.type === 'telephone') {
                    var phoneProvider = document.getElementById('phoneProvider').value.trim();
                    var phoneStatus = document.getElementById('phoneStatus').value.trim();
                    var IPAddress = document.getElementById('IPAddress').value.trim();
                    var deviceID = document.getElementById('deviceID').value.trim();
                    var notesPhone = document.getElementById('newNodeInfo').value.trim();
                    finalName = newName

                    var newInfo = `Provider: ${phoneProvider}\nStatus: ${phoneStatus}\nIPAddress: ${IPAddress}\nDevice ID: ${deviceID}\nNotes: ${notesPhone}`;
                }
                if (nodeToRename.type === 'location') {
                    var relevance = document.getElementById('locationRelevance').value.trim();
                    var address = document.getElementById('locationAddress').value.trim();
                    var city = document.getElementById('locationCity').value.trim();
                    var postcode = document.getElementById('locationPostcode').value.trim();
                    var mapLink = document.getElementById('locationMapLink').value.trim();
                    var notesLocation = document.getElementById('newNodeInfo').value.trim();

                    finalName = `Address: ${address}${city ? `\nCity: ${city}` : ''}${postcode ? `\nPostcode: ${postcode}` : ''}`;
                    
                    var newInfo = `Relevance: ${relevance}\nMap Link: ${mapLink}\nNotes: ${notesLocation}`;
                }
                if (nodeToRename.type === 'address') {
                    var address = document.getElementById('addressAddress').value.trim();
                    var city = document.getElementById('addressCity').value.trim();
                    var postcode = document.getElementById('addressPostcode').value.trim();
                    var mapLink = document.getElementById('addressMapLink').value.trim();
                    var notesAddress = document.getElementById('newNodeInfo').value.trim();
                    finalName = `Address: ${address}${city ? `\nCity: ${city}` : ''}${postcode ? `\nPostcode: ${postcode}` : ''}`;

                    var newInfo = `Map Link: ${mapLink}\nNotes: ${notesAddress}`;
                }
                if (nodeToRename.type === 'company') {
                    var companyRole = document.getElementById('companyRole').value.trim();
                    var companyName = document.getElementById('newNodeName').value.trim();
                    var companyNumber = document.getElementById('companyNumber').value.trim();
                    var companyAddress = document.getElementById('companyAddress').value.trim();
                    var companyCity = document.getElementById('companyCity').value.trim();
                    var companyPostcode = document.getElementById('companyPostcode').value.trim();
                    var companyWebsiteLink = document.getElementById('companyWebsiteLink').value.trim();
                    var companyMapLink = document.getElementById('companyMapLink').value.trim();
                    var notesCompany = document.getElementById('newNodeInfo').value.trim();

                    finalName = `Name: ${companyName}${companyNumber ? `\nCompany Number: ${companyNumber}` : ''}`;

                    var newInfo = `Role: ${companyRole}\nAddress: ${companyAddress}\nCity: ${companyCity}\nPostcode: ${companyPostcode}\nWebsite Link: ${companyWebsiteLink}\nMap Link: ${companyMapLink}\nNotes: ${notesCompany}`;
                }

                if (typesOfVehicle.includes(nodeToRename.type)) {
                    var ccmsMake = document.getElementById('ccmsMake').value.trim();
                    var ccmsModel = document.getElementById('ccmsModel').value.trim();
                    var ccmsPreviousOwner = document.getElementById('ccmsPreviousOwner').value.trim();
                    var ccmsCurrentOwner = document.getElementById('ccmsCurrentOwner').value.trim();
                    var IssueDate = document.getElementById('IssueDate').value
                    var ccmsHPIMIAFTR = document.getElementById('ccmsHPIMIAFTR').value.trim();
                    var ccmsSpecialSelect = Array.from(document.getElementById('ccmsSpecialSelect').selectedOptions).map(option => option.value);
                    var notesCMMS = document.getElementById('newNodeInfo').value.trim();
                    var ccmsRegistration = document.getElementById('newNodeName').value.trim();
                    finalName = `Registration: ${ccmsRegistration}${ccmsMake ? `\nMake: ${ccmsMake}` : ''}${ccmsModel ? `\nModel: ${ccmsModel}` : ''}`;

                    var newInfo = `Previous Owner: ${ccmsPreviousOwner}\nCurrent Keeper/Owner: ${ccmsCurrentOwner}\nLatest V5 issued: ${IssueDate ? formatDateForDisplay(IssueDate) : ''}\nHPI/MIAFTR Markers: ${ccmsHPIMIAFTR}\nSpecial Attributes: ${ccmsSpecialSelect.join(', ')}\nNotes: ${notesCMMS}`;
                    
                    var temp = nodeToRename.type.split('_')[0];
                    nodeToRename.type = temp;

                    if(ccmsHPIMIAFTR && !ccmsSpecialSelect.includes('Cloned')) {
                        nodeToRename.type = `${nodeToRename.type}_amber`
                    }

                    if(ccmsSpecialSelect.includes('Cloned')) {
                        nodeToRename.type = `${nodeToRename.type}_red`;
                    }

                    const ccmsSpecialSelectcheck = document.getElementById('ccmsSpecialSelect');
                    console.log(ccmsSpecialSelectcheck);
                    if (ccmsSpecialSelectcheck) {
                        ccmsSpecialSelectcheck.addEventListener('change', function(event) {
                            const selectedValues = Array.from(this.selectedOptions).map(opt => opt.value).join(',');
                            console.log(selectedValues);
                            renderCCMSSpecialCards('ccmsSpecialSelect', 'ccmsSpecialSelect_cards', ccmsSpecialSelect.join(','))
                        });
                    }
                    

                }
                if (nodeToRename.type === 'operation') {
                    var newInfo = document.getElementById('newNodeInfo').value.trim();
                    finalName = newName
                }
                
                nodeToRename.name = finalName;
                nodeToRename.size = sizeSelect.value ? parseInt(sizeSelect.value) : nodeToRename.size;
                nodeToRename.info = newInfo;
                
                drawNetwork();
                saveState();
            },
            function() {
                confirm_modal.display(false);
            },
            {}
        );
    }
    
    renamingMode = false;
    renameBtn.textContent = 'Rename Node';
    updateEditingModeVisual();
}

// Add this function to handle CCMS special attributes cards
function renderCCMSSpecialCards(selectId, containerId, selectedValuesString) {
    const select = document.getElementById(selectId);
    const container = document.getElementById(containerId);
    const selectedValues = selectedValuesString ? selectedValuesString.split(',').map(v => v.trim()).filter(v => v) : [];

    // Clear existing cards and delete button
    container.innerHTML = '';
    container.style.display = 'flex';
    container.style.flexWrap = 'wrap';
    container.style.gap = '5px';
    container.style.alignItems = 'center';

    selectedValues.forEach(value => {
        const card = document.createElement('div');
        card.className = 'ccms-card';
        card.setAttribute('data-value', value);

        const valueSpan = document.createElement('span');
        valueSpan.textContent = value;
        valueSpan.style.paddingRight = '10px';

        const closeBtn = document.createElement('span');
        closeBtn.innerHTML = '&times;';
        closeBtn.style.cssText = `
            position: absolute;
            top: 1px;
            right: 1px;
            transform: translate(-2px, 0);
            color: red;
            cursor: pointer;
            font-weight: bold;
            font-size: 14px;
        `;
        closeBtn.onclick = () => {
            card.remove();
            const optionToDeselect = Array.from(select.options).find(opt => opt.value === value);
            if (optionToDeselect) {
                optionToDeselect.selected = false;
                select.dispatchEvent(new Event('change', { bubbles: true }));
            }
        };

        card.style.cssText = `
            display: inline-flex;
            align-items: center;
            justify-content: center;
            padding: 8px 12px;
            position: relative;
            border: 1px solid #ccc;
            border-radius: 4px;
            background-color: #f9f9f9;
            font-size: 12px;
            text-align: center;
        `;

        card.appendChild(valueSpan);
        card.appendChild(closeBtn);
        container.appendChild(card);
    });

    // Add "Delete All" button if more than one card
    if (selectedValues.length > 1) {
        const deleteAllBtn = document.createElement('button');
        deleteAllBtn.textContent = 'Delete All';
        deleteAllBtn.className = 'delete-all-btn';
        deleteAllBtn.style.cssText = `
            margin-left: 10px;
            padding: 4px 8px;
            font-size: 12px;
            background-color: #ffdddd;
            border: 1px solid #cc0000;
            color: #cc0000;
            border-radius: 4px;
            cursor: pointer;
        `;
        deleteAllBtn.onclick = () => {
            Array.from(select.options).forEach(opt => opt.selected = false);
            container.innerHTML = '';
            select.dispatchEvent(new Event('change', { bubbles: true }));
        };
        container.appendChild(deleteAllBtn);
    }
}

function clearWeb() {

        confirm_modal.message('Clear Web?', 'Are you sure you want to clear the entire web? This cannot be undone', function(){ 
            nodes = []
            links = []
            drawNetwork()
            saveState()
            // GetAllWebNames()
            document.getElementById('web-name-display').textContent = '';
            document.getElementById('save-btn').style.display = 'none';
            document.getElementById('save-as-new-btn').style.display = 'none';
            document.getElementById('clear-btn').style.display = 'none';
            document.getElementById('delete-btn').style.display = 'none';

            currentWebName = null;
        
        } , function(){confirm_modal.display(false)},{});   
}

function clearWeb2() {

            nodes = []
            links = []
            drawNetwork()
            saveState()
            // GetAllWebNames()
            // document.getElementById('web-name-display').textContent = '';
            document.getElementById('save-btn').style.display = 'none';
            document.getElementById('save-as-new-btn').style.display = 'none';
            document.getElementById('clear-btn').style.display = 'none';

            currentWebName = null;
        

}


function toggleMode() {
    isViewMode = !isViewMode;
    toggleModeBtn.textContent = isViewMode ? 'Design Mode' : 'View Mode';

    // const controls = document.getElementById('controls');
    const modeBanner = document.getElementById('mode-banner');
    const networkContainer = document.getElementById('network-container');
    
    // controls.querySelectorAll('a, input, textarea, label').forEach(element => {
    //     if (element.id !== 'toggle-mode-btn' && element.id !== 'fit-btn' &&
    //         element.id !== 'palette-toggle' && element.id !== 'connect-btn' &&
    //         element.id !== 'recolourBorderBox-btn' && element.id !== 'recolorEntity-btn' &&
    //         element.id !== 'rename-btn' && element.id !== 'renameLink-btn') {
    //         element.style.display = isViewMode ? 'none' : 'initial';
    //     }
    // });

    if (isViewMode) {
        modeBanner.classList.remove('design-mode');
        modeBanner.classList.add('view-mode');
        modeBanner.textContent = 'VIEW MODE - Left click: toggle children | Right click: view details';
        panZoomInstance.enablePan();
        panZoomInstance.enableZoom();
        document.getElementById('node-palette').classList.add('palette-hidden');
    } else {
        modeBanner.classList.remove('view-mode');
        modeBanner.classList.add('design-mode');
        modeBanner.textContent = 'DESIGN MODE - Click nodes to add connections | Shift+Click: move node with children';
        panZoomInstance.enablePan();
        panZoomInstance.enableZoom();
        palette.classList.remove('palette-hidden');
    }

    drawNetwork(isViewMode);
}

connectBtn.addEventListener('click', () => {
    if (multipleConnectMode) {
        // Exit multiple connect mode
        multipleConnectMode = false;
        multipleConnectSourceNode = null;
        connectingMode = false;
        connectBtn.textContent = 'Connect Nodes';
        message_modal.message("Info", "Multiple connect mode stopped.");
        updateEditingModeVisual();
        return;
    }
    
    // Regular connect mode toggle (existing code)
    connectingMode = !connectingMode;
    connectBtn.textContent = connectingMode ? 'Cancel' : 'Connect Nodes';
    
    // Reset firstNodeToConnect when toggling connecting mode
    if (!connectingMode) {
        firstNodeToConnect = null;
    }
    
    if(connectingMode) {
        renamingMode = false;
        renameBtn.textContent = 'Rename Node';
        recolouringBorderBoxMode = false;
        document.getElementById('recolourBorderBox-btn').textContent = 'Edit Border Box';
        recoloringEntityMode = false;
        document.getElementById('recolorEntity-btn').textContent = 'Recolor Entity';
        renamingLinkMode = false;
        document.getElementById('renameLink-btn').textContent = 'Edit Link';
    }
    updateEditingModeVisual();
});

renameBtn.addEventListener('click', () => {
    renamingMode = !renamingMode;
    renameBtn.textContent = renamingMode ? 'Cancel' : 'Rename Node';
    if(renamingMode) {
        connectingMode = false;
        connectBtn.textContent = 'Connect Nodes';
        recolouringBorderBoxMode = false;
        document.getElementById('recolourBorderBox-btn').textContent = 'Edit Border Box';
        recoloringEntityMode = false;
        document.getElementById('recolorEntity-btn').textContent = 'Recolor Entity';
        renamingLinkMode = false;
        document.getElementById('renameLink-btn').textContent = 'Edit Link';
    }
    updateEditingModeVisual();
});

// Add keyboard event listener for ESC key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape' && multipleConnectMode) {
        // Exit multiple connect mode
        multipleConnectMode = false;
        multipleConnectSourceNode = null;
        connectingMode = false;
        connectBtn.textContent = 'Connect Nodes';
        updateEditingModeVisual();
        message_modal.message("Info", "Multiple connect mode stopped (ESC pressed).");
    }
});

clearBtn.addEventListener('click', clearWeb);


document.addEventListener('keydown', function(event) {
    if (event.ctrlKey && event.altKey && event.key.toLowerCase() === 'x') {
        event.preventDefault();
        clearWeb();
    }
});


fitBtn.addEventListener('click', () => {
    if (panZoomInstance) {
        panZoomInstance.resetZoom();
        panZoomInstance.center();
    }
});

undoBtn.addEventListener('click', undo);
redoBtn.addEventListener('click', redo);
toggleModeBtn.addEventListener('click', toggleMode);
closePopupBtn.addEventListener('click', hideNodeInfo);



function saveAsWebToDatabase() {
    // const webName = prompt("Enter a name for this web:");
    // if (!webName) return;

    var content = `
        <div class="form-group mb-3" style="text-align: center;">
            <div id="SaveInput" style="">
                <div class="form-group mb-2">
                    <input type="text" class="form-control" placeholder="Enter a name for this web" id="saveName" style="margin: 0 auto; width: 80%;">
                </div>
            </div>
            <div class="row" style="display: flex; justify-content: center; margin-top: 10px;">
                <div id="error_message_save" class="error-message" style="color: red; font-weight: bold;"></div>
            </div>
        </div>`

        var message_content = `
        <form id="newNodeForm">
            <div class="row" style="justify-content: center;">
                <div class="col-8">
                    ${content}
                </div>
            </div>
        </form>`;

        confirm_modal.message('Save Web', message_content, function(){ checkinputsSave()} , function(){confirm_modal.display(false)},{});
}

function checkinputsSave(){
    const webName = document.getElementById('saveName').value.trim();
    document.getElementById('error_message_save').textContent = '';
    if (!webName) {
        document.getElementById('error_message_save').textContent = 'Web name is required.';
        confirm_modal.display(true);
        return false;
    }

    // First check if web name exists
    $.ajax({
        url: 'fraud_spider.aspx/CheckWebNameExists',
        type: 'POST',
        data: JSON.stringify({ post_data: JSON.stringify({ webName: webName }) }),
        contentType: 'application/json',
        success: function(response) {
            const result = JSON.parse(response.d);

            if (result.success) {
                if (result.exists) {
                    confirm_modal.message(
                        'Overwrite Web?',
                        `A web named "${webName}" already exists. Do you want to overwrite it?`,
                        function() { saveWeb(webName, true); },
                        function() { confirm_modal.display(false); },
                        {}
                    );
                } else {
                    saveWeb(webName, false);
                }
            } else {
                message_modal.message("Error", "Error checking web name, if the issue persists, please contact the CAT Team.");
                
            }
        },
        error: function() {
            message_modal.message("Error", "Error connecting to server, if the issue persists, please contact the CAT Team.");
        }
    });
}


// ...existing code...
function saveWeb(webName, overwrite) {
    // Create new IDs for nodes and update links accordingly when overwriting
    let nodesToSave = nodes;
    let linksToSave = links;
    
    if (overwrite || (currentWebName && !overwrite)) {
        const idMap = {};
        nodesToSave = nodes.map(node => {
            const newNode = { ...node };
            const newId = `node-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
            idMap[node.id] = newId;
            newNode.id = newId;
            return newNode;
        });

        linksToSave = links.map(link => ({
            sourceId: idMap[link.sourceId],
            targetId: idMap[link.targetId],
            name: link.name,
            linkColor: link.linkColor,
            linkStyle: link.linkStyle

        }));
    }

    const post_data = {
        webName: webName,
        nodes: nodesToSave,
        links: linksToSave,
        overwrite: overwrite
    };

    console.log(post_data);

    $.ajax({
        url: 'fraud_spider.aspx/SaveWeb',
        type: 'POST',
        data: JSON.stringify({ post_data: JSON.stringify(post_data) }),
        contentType: 'application/json',
        beforeSend: function () { loading_modal.display(true) },
            complete: function () { loading_modal.display(false) },
            success: function (response) {
            const result = JSON.parse(response.d);
            if (result.success) {
 
                message_modal.message('Success', `Web <b>${webName}</b> ${overwrite ? 'updated' : 'saved'} successfully`);
                // Update the current nodes and links with new IDs if overwriting
                if (overwrite) {
                    nodes = nodesToSave;
                    links = linksToSave;
                    drawNetwork();
                }

                // Update current web name and display
                currentWebName = webName;
                
                // Refresh the dropdown AFTER successful save
                GetAllWebNames();
            } else {
                message_modal.message("Error", "Error Saving record, if the issue persists, please contact the CAT Team.");
            }
        },
        error: function() {
            message_modal.message("Error", "Error connecting to server, if the issue persists, please contact the CAT Team.");
        }
    });
}

var webDropDown = ''

function GetAllWebNames() {
    $.ajax({
        url: 'fraud_spider.aspx/GetAllWebNames',
        type: 'POST',   
        data: JSON.stringify({}),
        contentType: 'application/json',
        success: function(response) {
            const result = JSON.parse(response.d);
            if (result.success) {
   
                // You can populate a dropdown or display the names as needed
                // For example, you could create a dropdown in the modal

                webDropDown = '<option value="">Select a web to load</option>';
                result.webNames.forEach(web => {
                    webDropDown += `<option value="${web}">${web}</option>`;
                });

            }
            else {
                message_modal.message("Error", "Error fetching web names, if the issue persists, please contact the CAT Team.");
            }
        },
        error: function() {
            message_modal.message("Error", "Error connecting to server, if the issue persists, please contact the CAT Team.");
        }
    });
}
// GetAllWebNames();


function loadWebFromDatabase() {
    var content = `
        <div class="form-group mb-3" style="text-align: center;">
            <select class="form-control" id="webSelect" style="margin: 0 auto; width: 80%;">
                ${webDropDown}
            </select>
            <div class="row" style="display: flex; justify-content: center; margin-top: 10px;">
                <div id="error_message_load" class="error-message" style="color: red; font-weight: bold;"></div>
            </div>
        </div>`;

    var message_content = `
        <form id="loadWebForm">
            <div class="row" style="justify-content: center;">
                <div class="col-8">
                    ${content}
                </div>
            </div>
        </form>`;

    confirm_modal.message('Load Web', message_content, function(){ checkLoadInputs()} , function(){confirm_modal.display(false)},{});

    // Add focus to the webSelect dropdown when the modal loads
    setTimeout(() => {
        const webSelect = document.getElementById('webSelect');
        if (webSelect) {
            webSelect.focus();

            // Add event listener for Enter key to trigger checkLoadInputs
            webSelect.addEventListener('keydown', function(event) {
                if (event.key === 'Enter') {
                    event.preventDefault();
                    checkLoadInputs();
                    confirm_modal.display(false)
                }
            });
        }
    }, 0);
}



function checkLoadInputs() {
    const webSelect = document.getElementById('webSelect');
    const selectedWeb = webSelect.value;
    const errorMessage = document.getElementById('error_message_load');
    
    if (!selectedWeb) {
        errorMessage.textContent = 'Please select a web to load';
        confirm_modal.display(true);
        return false;
    }

    loadSelectedWeb(selectedWeb);
}

let currentWebName = null;

function loadSelectedWeb(webName) {
    $.ajax({
        url: 'fraud_spider.aspx/LoadWeb',
        type: 'POST',
        data: JSON.stringify({ post_data: JSON.stringify({ webName: webName }) }),
        contentType: 'application/json',
        success: function(response) {
            const result = JSON.parse(response.d);

            if (result.success) {
                // Convert DataTable rows to node objects
                nodes = result.nodes.map(node => ({
                    id: node.NODE_ID,
                    name: node.NAME,
                    x: parseFloat(node.X_COORD),
                    y: parseFloat(node.Y_COORD),
                    color: node.COLOR,
                    size: parseInt(node.SIZE),
                    info: node.INFO,
                    type: node.NODE_TYPE, // Convert to lowercase to match our type keys
                    childrenVisible: true,  // For toggling child visibility
                    visible: true,          // For being visible itself
                    width: node.WIDTH ? parseFloat(node.WIDTH) : undefined,
                    height: node.HEIGHT ? parseFloat(node.HEIGHT) : undefined,
                    borderColor: node.BORDER_COLOR || '#000000',
                    borderStyle: node.BORDER_STYLE || 'solid',
                    borderWidth: node.BORDER_WIDTH || '2',
                    hazeCssStyle: node.HAZECSSSTYLE || 'parent-node-glow-blue',
                    textColour: node.TEXTCOLOUR || '#000000'

                }));

                // Convert DataTable rows to link objects
                links = result.links.map(link => ({
                    sourceId: link.SOURCE_NODE_ID,
                    targetId: link.TARGET_NODE_ID,
                    name: link.NAME,
                    linkColor: link.LINK_COLOR || '#666',
                    linkStyle: link.LINK_STYLE || 'solid'
                }));
                currentWebName = webName
                
                drawNetwork();
                saveState();
                initializePanZoom(); // Initialize pan/zoom after loading
                showPalette()
                document.getElementById('save-btn').style.display = 'block';
                document.getElementById('save-as-new-btn').style.display = 'block';
                document.getElementById('clear-btn').style.display = 'block';
                document.getElementById('delete-btn').style.display = 'block';

                // message_modal.message('Success', `Web "${webName}" loaded successfully`);

                document.addEventListener('keydown', function(event) {
                    if (event.ctrlKey && event.altKey && event.key.toLowerCase() === 's') {
                        event.preventDefault();
                        // saveWeb();
                        saveWeb(currentWebName, true);
                    }
                })
                
                document.addEventListener('keydown', function(event) {
                    if (event.ctrlKey && event.altKey && event.key.toLowerCase() === 'q') {
                        event.preventDefault();
                        saveAsWebToDatabase();
                    }
                })

                document.addEventListener('keydown', function(event) {
                    if (event.ctrlKey && event.altKey && event.key.toLowerCase() === 'x') {
                        event.preventDefault();
                        clearWeb();
                    }
                })
                
                document.addEventListener('keydown', function(event) {
                    if (event.ctrlKey && event.altKey && event.key.toLowerCase() === 'z') {
                        event.preventDefault();
                        undo();
                    }
                })
                
                document.addEventListener('keydown', function(event) {
                    if (event.ctrlKey && event.altKey && event.key.toLowerCase() === 'y') {
                        event.preventDefault();
                        redo();
                    }
                })

                document.addEventListener('keydown', function(event) {
                    if (event.ctrlKey && event.altKey && event.key.toLowerCase() === 'd') {
                        event.preventDefault();
                        deleteWebCheck();
                    }
                });                
                
            } else {
                message_modal.message("Error", "Error loading web, if the issue persists, please contact the CAT Team.");
            }
        },
        error: function() {
            message_modal.message("Error", "Error connecting to server, if the issue persists, please contact the CAT Team.");
        }
    });
}

function chooseNewWeb() {

    clearWeb2();

        var content = `
        <div class="form-group mb-3" style="text-align: center;">
            <select class="form-control" id="nodeType" onchange="toggleInputs()" style="margin: 0 auto; width: 80%;">
            <option value="">Select Type</option>
            <option value="claim">Claim Number (Default)</option>
            <option value="entity">Entity</option>
            <option value="person">Person</option>
            <option value="company">Company</option>
            <option value="location">Location</option>
            <option value="operation">Operation</option>
            </select>
            <textarea class="form-control mt-2" id="customInfo" placeholder="Additional Information (optional)" rows="2" style="margin: 0 auto; width: 80%;"></textarea>
            <div class="row" style="display: flex; justify-content: center; margin-top: 10px;">
            <div id="error_message" class="error-message" style="color: red; font-weight: bold;"></div>
            </div>
            </div>

        <div id="claimInputs" style="display: none;">
            <div class="form-group mb-2">
                <input type="text" class="form-control compulsory" placeholder="Claim Number (Required)" id="claimNo">
            </div>
            <div class="form-group mb-2">
                <input type="date" class="form-control" placeholder="DoL" id="claimDol">
            </div>
            <div class="form-group mb-2">
                <input type="time" class="form-control" placeholder="Time" id="claimTime">
            </div>
            <div class="form-group mb-2">
                <input type="text" class="form-control" placeholder="Circs" id="claimCircs">
            </div>
            <div class="form-group mb-2">
                <input type="text" class="form-control" placeholder="Location" id="claimLocation">
            </div>
        </div>    

        <div id="entityInputs" style="display: none;">
        <div class="form-group mb-2">
            <input type="text" class="form-control compulsory" placeholder="Entity Details Name (Required)" id="entityDetailsName">
            </div>
            <div class="form-group mb-2">
            <input type="text" class="form-control" placeholder="Entity Details 1" id="entityDetails1">
            </div>
            <div class="form-group mb-2">
            <input type="text" class="form-control" placeholder="Entity Details 3" id="entityDetails2">
            </div>
             <div class="form-group mb-2">
            <input type="text" class="form-control" placeholder="Entity Details 3" id="entityDetails3">
            </div>
        </div>    

        <div id="personInputs" style="display: none;">
            <div class="form-group mb-2">
            <input type="text" class="form-control" placeholder="Role" id="personRole">
            </div>
            <div class="form-group mb-2">
            <input type="text" class="form-control compulsory" placeholder="Full Name (Required)" id="personName">
            </div>
            <div class="form-group mb-2">
            <input type="date" class="form-control" placeholder="Date of Birth" id="personDob">
            </div>
        </div>

        <div id="companyInputs" style="display: none;">
            <div class="form-group mb-2">
                <input type="text" class="form-control" placeholder="Role" id="companyRole">
            </div>
            <div class="form-group mb-2">
                <input type="text" class="form-control compulsory" placeholder="Name (Required)" id="companyName">
            </div>
            <div class="form-group mb-2">
                <input type="text" class="form-control" placeholder="Company Number" id="companyNumber">
            </div>
             <div class="form-group mb-2">
                <input type="text" class="form-control" placeholder="Address" id="companyAddress">
            </div>
            <div class="form-group mb-2">
                <input type="text" class="form-control" placeholder="City" id="companyCity">
            </div>
            <div class="form-group mb-2">
                <input type="text" class="form-control" placeholder="Postcode" id="companyPostcode">
            </div>
            <div class="form-group mb-2">
                <input type="text" class="form-control" placeholder="Website Link" id="companyWebsite">
            </div>
            <div class="form-group mb-2">
                <input type="text" class="form-control" placeholder="Map Link" id="companyMapLink">
            </div>
        </div>

        <div id="locationInputs" style="display: none;">
            <div class="form-group mb-2">
                <input type="text" class="form-control" placeholder="Relevance" id="locationRelevance">
            </div>
            <div class="form-group mb-2">
                <input type="text" class="form-control compulsory" placeholder="Address (Required)" id="locationAddress">
            </div>
            <div class="form-group mb-2">
                <input type="text" class="form-control" placeholder="City" id="locationCity">
            </div>
            <div class="form-group mb-2">
                <input type="text" class="form-control" placeholder="Postcode" id="locationPostcode">
            </div>
            <div class="form-group mb-2">
                <input type="text" class="form-control" placeholder="Map Link" id="locationMapLink">
            </div>
        </div>
        
        <div id="operationInputs" style="display: none;">
            <div class="form-group mb-2">
            <input type="text" class="form-control compulsory" placeholder="Name (Required)" id="operationName">
            </div>
        </div>`;

        var message_content = `
        <form id="newNodeForm">
            <div class="row" style="justify-content: center;">
                <div class="col-8">
                    ${content}
                </div>
            </div>
        </form>`;

        confirm_modal.message('Add New Node', message_content, function(){ checkinputs()} , function(){confirm_modal.display(false)},{});

        // Update toggleInputs to reset validation styling
        window.toggleInputs = function() {
            const type = document.getElementById('nodeType').value;
            document.getElementById('personInputs').style.display = 'none';
            document.getElementById('companyInputs').style.display = 'none';
            document.getElementById('locationInputs').style.display = 'none';
            document.getElementById('claimInputs').style.display = 'none';
            document.getElementById('entityInputs').style.display = 'none';
            document.getElementById('operationInputs').style.display = 'none';
            
            // Reset any validation styling
            document.querySelectorAll('.compulsory').forEach(input => {
                input.style.border = '';
            });
            
            if (type) {
                document.getElementById(`${type}Inputs`).style.display = 'block';
            }
        }

        // Add focus to the webSelect dropdown when the modal loads
        setTimeout(() => {
            const nodeType = document.getElementById('nodeType');
            if (nodeType) {
                nodeType.focus();

                // Add event listener for Enter key to trigger checkLoadInputs
                nodeType.addEventListener('keydown', function(event) {
                    if (event.key === 'Enter') {
                        event.preventDefault();
                        checkinputs();
                        confirm_modal.display(false)
                    }
                });
            }
        }, 0);

        saveState();
    
    initializePanZoom(); // Move outside the if block
}

// Add event listeners for save/load buttons
if (!currentWebName) {
    document.getElementById('save-btn').style.display = 'none';
    document.getElementById('save-as-new-btn').style.display = 'none';
    document.getElementById('delete-btn').style.display = 'none';
    document.getElementById('clear-btn').style.display = 'none';

} 

document.getElementById('save-as-new-btn').addEventListener('click', saveAsWebToDatabase)

document.getElementById('save-btn').addEventListener('click', function() {
    if (currentWebName) {
        saveWeb(currentWebName, true);
    } else {
        message_modal.message("Error", "No web is currently loaded to save.");
    }
});

document.getElementById('load-btn').addEventListener('click', function() {
    if (currentWebName) {
        confirm_modal.message('Load New Web?', 'Loading a new web will discard any unsaved changes to the current web. Do you want to continue?', function(){ loadWebFromDatabase() } , function(){confirm_modal.display(false)},{});
}
    else {
        loadWebFromDatabase();
    }   
});

document.getElementById('new-btn').addEventListener('click', function() {
    if (currentWebName) {
        confirm_modal.message('Create New Web?', 'Creating a new web will discard any unsaved changes to the current web. Do you want to continue?', function(){chooseNewWeb() } , function(){confirm_modal.display(false)},{});
}

    else {
        clearWeb();
        chooseNewWeb();
    }   
});

document.addEventListener('keydown', function(event) {
    if (event.ctrlKey && event.altKey && event.key.toLowerCase() === 'n') {
        event.preventDefault(); // Prevent any default behavior

        if (currentWebName) {
            confirm_modal.message('Create New Web?', 'Creating a new web will discard any unsaved changes to the current web. Do you want to continue?', function(){chooseNewWeb() } , function(){confirm_modal.display(false)},{});
    } else {
           chooseNewWeb();
    }
     
    }
});


document.addEventListener('keydown', function(event) {
    if (event.ctrlKey && event.altKey && event.key.toLowerCase() === 'p') {
        event.preventDefault();
        // saveWeb();
        if (currentWebName) {
            confirm_modal.message('Load New Web?', 'Loading a new web will discard any unsaved changes to the current web. Do you want to continue?', function(){ loadWebFromDatabase() } , function(){confirm_modal.display(false)},{});
    } else {
        loadWebFromDatabase()
    }
    }
}
);

document.getElementById('delete-btn').addEventListener('click', deleteWebCheck);

function checkinputs() {

    // const defaultColor = "#829E8F";
    const defaultColor = "#666";
    const defaultSize = 4;
    const defaultInfo = "This is the central node of your web.";
    const type = document.getElementById('nodeType').value;
    const error_message = document.getElementById("error_message");
    error_message.innerHTML = '';
    if (!type) {

        error_message.innerHTML = 'Please select a node type';
        error_message.style.display = 'block';
        confirm_modal.display(true)
        return false; // Prevent modal from closing
    }

    let isValid = true;
    let compulsoryInput;

    switch(type) {
        case 'person':
            compulsoryInput = document.getElementById('personName');
            break;
        case 'entity':
            compulsoryInput = document.getElementById('entityDetailsName');
            break;
        case 'company':
            compulsoryInput = document.getElementById('companyName');
            break;
        case 'location':
            compulsoryInput = document.getElementById('locationAddress');
            break;
        case 'claim':
            compulsoryInput = document.getElementById('claimNo');
            break;
        case 'operation':
            compulsoryInput = document.getElementById('operationName');
            break;
    }

    // const error_message = document.getElementById("error_message");
    error_message.innerHTML = '';
    compulsoryInput.style.border = '';

    if (!compulsoryInput.value.trim()) {
        error_message.innerHTML = 'Please fill in the required field.';
        error_message.style.display = 'block';
        compulsoryInput.style.border = '2px solid red';
        confirm_modal.display(true)
        return false; // Prevent modal from closing

    }

    let nodeName = '';
    let nodeInfo = '';
    let nodeInfo1 = '';
    let nodeInfo2 = '';



    switch(type) {
        case 'person':
            rolePerson = document.getElementById('personRole').value
            namePerson = document.getElementById('personName').value;
            const dobInput = document.getElementById('personDob').value;
            const dobParts = dobInput.split('-');
            dob = dobInput ? `${dobParts[2]}/${dobParts[1]}/${dobParts[0]}` : ''; // Convert to DD/MM/YYYY format if valid

            nodeName = `Role: ${rolePerson}\nName: ${namePerson}${dob ? `\nDOB: ${dob}` : ''}`;

            nodeInfo = document.getElementById('customInfo').value
            break;
        case 'entity':
            nodeName = document.getElementById('entityDetailsName').value;
            nodeInfo1 = document.getElementById('entityDetails1').value;
            nodeInfo2 = document.getElementById('entityDetails2').value;
            nodeInfo3 = document.getElementById('entityDetails3').value;
            // Combine the three pieces of information separated by |
            nodeInfo = `${nodeInfo1}|${nodeInfo2 || ''}|${nodeInfo3 || ''}`;
            break;
        case 'company':
            
            nameCompany = document.getElementById('companyName').value;
            numberCompany = document.getElementById('companyNumber').value;
            nodeName = [nameCompany, numberCompany].filter(value => value.trim() !== '').join('\n');
            nodeName = `${nameCompany || ''}${numberCompany ? `\nCompany Number: ${numberCompany}` : ''}`;

            roleCompany = document.getElementById('companyRole').value
            addressCompany = document.getElementById('companyAddress').value
            cityCompany = document.getElementById('companyCity').value
            postcodeCompany = document.getElementById('companyPostcode').value
            websiteCompany = document.getElementById('companyWebsite').value
            mapLinkCompany = document.getElementById('companyMapLink').value
            notesCompany = document.getElementById('customInfo').value
            nodeInfo = `Role: ${roleCompany}\nAddress: ${addressCompany} \nCity: ${cityCompany}\nPostcode ${postcodeCompany}\nWebsite: ${websiteCompany}\nMap Link: ${mapLinkCompany}\nNotes: ${notesCompany}`;
            //
            break;
        case 'location':
            addressLocation = document.getElementById('locationAddress').value;
            cityLocation = document.getElementById('locationCity').value
            postcodeLocation = document.getElementById('locationPostcode').value
            nodeName = [addressLocation, cityLocation, postcodeLocation].filter(value => value.trim() !== '').join(', ');
            nodeName = `Address: ${addressLocation}${cityLocation ? `, ${cityLocation}` : ''}${postcodeLocation ? `, ${postcodeLocation}` : ''}`;

            relevanceLocation = document.getElementById('locationRelevance').value
            mapLinkLocation = document.getElementById('locationMapLink').value
            notesLocation = document.getElementById('customInfo').valuete
            nodeInfo = `Relevance: ${relevanceLocation}\nMap Link: ${mapLinkLocation}\nNotes: ${notesLocation}`;

            break;
        case 'claim':
            numberClaim = document.getElementById('claimNo').value;
            dolClaim = document.getElementById('claimDol').value;

            const dolParts = dolClaim.split('-');
            formattedDol = dolParts.length === 3 ? `${dolParts[2]}/${dolParts[1]}/${dolParts[0]}` : dolClaim; // Convert to DD/MM/YYYY format if valid

            nodeName = `Claim NUmber: ${numberClaim}${formattedDol ? `\nDoL: ${formattedDol}` : ''}`;


            timeClaim = document.getElementById('claimTime').value;
            circsClaim = document.getElementById('claimCircs').value;
            locationClaim = document.getElementById('claimLocation').value;
            notesClaim = document.getElementById('customInfo').value
            nodeInfo = `Time: ${timeClaim}\nCircs: ${circsClaim}\nLocation: ${locationClaim}\nNotes: ${notesClaim}`;

            break;
            case 'operation':
            operationName = document.getElementById('operationName').value

            nodeName = `Operation Name: ${operationName}`;

            nodeInfo = document.getElementById('customInfo').value
            break;
    }

    document.getElementById('save-as-new-btn').style.display = 'block';
    document.getElementById('clear-btn').style.display = 'block';


    const typeConfig = NODE_TYPES[type] || NODE_TYPES.default;        
    if (nodeName && isValid) {
        // const customInfo = document.getElementById('customInfo').value.trim();
        // const finalInfo = customInfo || nodeInfo || defaultInfo;
        const finalInfo =  nodeInfo || defaultInfo;
    
    
        const newNode = {
            id: `node-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
            name: nodeName,
            x: svg.clientWidth / 2,
            y: svg.clientHeight / 2,
            color: typeConfig.color || defaultColor,
            size: defaultSize,
            info: finalInfo,
            type: type,
            childrenVisible: true,
            visible: true,
            // Add default border properties for entities
            borderColor: type === 'entity' ? '#000000' : undefined, // Changed to black
            borderWidth: type === 'entity' ? '2' : undefined
        };
        
        nodes.push(newNode);
        showPalette()
        drawNetwork();
        saveState();
    }
}

function initializePanZoom() {
    if (!panZoomInstance) {
        panZoomInstance = svgPanZoom('#network-container', {
            zoomEnabled: true,
            panEnabled: true,
            dblClickZoomEnabled: false,
            mouseWheelZoomEnabled: true,
            controlIconsEnabled: true,
            fit: false,
            center: false
        });
    }
}



function deleteWebCheck() {

    if (!currentWebName) {
        message_modal.message("Error", "No web is currently loaded to delete.");
        return;
    }

    confirm_modal.message(
        'Delete Web', 
        `Are you sure you want to delete the web "${currentWebName}"? This cannot be undone.`, 
        function(){ deleteWeb() }, 
        function(){confirm_modal.display(false) },
        {}
    );
}

// Add deleteWeb function
function deleteWeb() {
    $.ajax({
        url: 'fraud_spider.aspx/DeleteWeb',
        type: 'POST',
        data: JSON.stringify({ post_data: JSON.stringify({ webName: currentWebName }) }),
        contentType: 'application/json',
        success: function(response) {
            const result = JSON.parse(response.d);
            if (result.success) {
                message_modal.message('Success', `Web "${currentWebName}" has been deleted.`);
                // Clear the current web
                nodes = [];
                links = [];
                currentWebName = null;
                drawNetwork();
                saveState();
                // Refresh the web names dropdown
                GetAllWebNames();
                currentWebName = null;

                document.getElementById('save-btn').style.display = 'none';
                document.getElementById('save-as-new-btn').style.display = 'none';
                document.getElementById('clear-btn').style.display = 'none';
                document.getElementById('delete-btn').style.display = 'none';
            } else {
                message_modal.message("Error", "There was an error deleting the web. Please try again.");
            }
        },
        error: function(response) {
            return message_modal.message("Error", "Error connecting to server")
        }
    });
}

document.getElementById('download-PDF-btn').addEventListener('click', downloadAsPdf);

function downloadAsPdf() {
    const { jsPDF } = window.jspdf;
    const svgElement = document.getElementById("network-container");

    // if (!svgElement) {
    //     console.error("Spider graph SVG not found.");
    //     return;
    // }

    if (nodes.length === 0) {
        message_modal.message("Info", "No web loaded, add one before downloading the PDF");
        return;
    }

    const svgString = new XMLSerializer().serializeToString(svgElement);
    const width = svgElement.clientWidth;
    const height = svgElement.clientHeight;

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");

    const img = new Image();
    const svgBlob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(svgBlob);

    img.onload = function () {
        ctx.drawImage(img, 0, 0, width, height);
        URL.revokeObjectURL(url);

        const imgData = canvas.toDataURL("image/png");

        // Determine orientation based on aspect ratio
        const orientation = width > height ? 'l' : 'p';
        const pdf = new jsPDF(orientation, 'px', [width, height]);

        pdf.addImage(imgData, 'PNG', 0, 0, width, height);
        
        // Generate filename
        const mainNodeName = nodes.length > 0 ? nodes[0].name.replace(/[^a-z0-9]/gi, '_').toLowerCase() : 'untitled';
        const today = new Date();
        const dateString = today.getFullYear() + '-' + (today.getMonth() + 1).toString().padStart(2, '0') + '-' + today.getDate().toString().padStart(2, '0');
        const filename = `fraud-spider-web-${mainNodeName}-${dateString}.pdf`;

        pdf.save(filename);
    };

    img.src = url;
}

document.getElementById('generate-report-btn').addEventListener('click', getReportData);

function getReportData() {
    if (nodes.length === 0) {
        message_modal.message("Info", "The web is empty. Add some nodes first.");
        return;
    }

    const content = `<div class="row justify-content-center mb-3">
        <div class="col-md-12">
            <label for="report_summary_textarea"><strong>Report Summary</strong></label>
            <textarea id="report_summary_textarea" class="form-control" style="height: 200px;" placeholder="Enter your report summary here..."></textarea>
        </div>
    </div>`;

    confirm_modal.message(`Add a summary to the report`, content, function() {
        // This callback is executed when the user clicks 'OK'
        const summaryText = document.getElementById('report_summary_textarea').value;
        generateWrittenReport(summaryText);
    }, function() {
        confirm_modal.display(false);
    }, {});
}

function generateWrittenReport(summaryText = '') {
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF();
    const adjacencyList = {};
    const nodeMap = {};

    // Build maps for quick lookups
    nodes.forEach(node => {
        nodeMap[node.id] = node;
        adjacencyList[node.id] = [];
    });

    // Build adjacency list from links
    links.forEach(link => {
        if (adjacencyList[link.sourceId]) {
            adjacencyList[link.sourceId].push(link.targetId);
        }
    });

    let yPosition = 15; // Starting Y position for text
    const xMargin = 15;
    const indentStep = 10;
    const lineSpacing = 7;
    
    // Add title
    const webTitle = currentWebName || "Fraud Spider Report";
    pdf.setFontSize(16);
    pdf.setFont("helvetica", "bold");
    pdf.text(webTitle, pdf.internal.pageSize.width / 2, yPosition, { align: "center" });
    yPosition += lineSpacing * 2;
    
    // Reset font size
    pdf.setFontSize(12);

     // Add the summary content first
     if (summaryText && summaryText.trim()) {
        pdf.setFont("helvetica", "bold");
        pdf.text("Report Summary", xMargin, yPosition);
        yPosition += lineSpacing * 2;
        
        pdf.setFont("helvetica", "normal");
        
        try {
            const lines = pdf.splitTextToSize(summaryText.trim(), 180);
            pdf.text(lines, xMargin, yPosition);
            yPosition += lines.length * lineSpacing + lineSpacing// Reduced extra space after summary from +2 to +lineSpacing
        } catch (e) {
            console.error("Error adding summary:", e);
            pdf.text("Summary text could not be displayed", xMargin, yPosition);
            yPosition += lineSpacing + lineSpacing; // Reduced from +10 to +2
        }
    }
    
    // Add node structure title
    pdf.setFont("helvetica", "bold");
    pdf.text("Node Structure", xMargin, yPosition);
    yPosition += lineSpacing * 2;
    
    // Simplified approach to add nodes to the PDF
    function processNode(nodeId, level, visited) {
        if (visited.has(nodeId)) return;
        visited.add(nodeId);
        
        // Check for page overflow
        if (yPosition > 270) {
            pdf.addPage();
            yPosition = 15;
        }
        
        const node = nodeMap[nodeId];
        if (!node) return;
        
        // Calculate indentation
        const xPos = xMargin + (level * indentStep);
        
        // Add node name
        try {
            pdf.setFont("helvetica", "bold");
            const name = String(node.name || "(Unnamed Node)").trim();
            pdf.text(name, xPos, yPosition);
            yPosition += lineSpacing;
            
            // Add node info if it exists
            if (node.info) {
                pdf.setFont("helvetica", "normal");
                const infoText = "Info: " + String(node.info || "").trim();
                
                try {
                    const infoLines = pdf.splitTextToSize(infoText, 180 - (level * indentStep));
                    pdf.text(infoLines, xPos, yPosition);
                    yPosition += infoLines.length * lineSpacing;
                } catch (e) {
                    console.error("Error with info text:", e);
                }
            }
            
            // Add spacing between nodes
            yPosition += lineSpacing;
            
            // Process child nodes
            const children = adjacencyList[nodeId] || [];
            for (let i = 0; i < children.length; i++) {
                const childId = children[i];
                if (childId && !visited.has(childId)) {
                    processNode(childId, level + 1, visited);
                }
            }
        } catch (error) {
            console.error("Error processing node:", error);
        }
    }
    
    // Start from the main node
    if (nodes.length > 0) {
        const visited = new Set();
        processNode(nodes[0].id, 0, visited);
    }
    
    // Generate filename and save
    try {
        const mainNodeName = nodes.length > 0 ? 
            String(nodes[0].name || "untitled").replace(/[^a-z0-9]/gi, '_').toLowerCase() : 
            'untitled';
        
        const today = new Date();
        const dateString = today.getFullYear() + '-' + 
            (today.getMonth() + 1).toString().padStart(2, '0') + '-' + 
            today.getDate().toString().padStart(2, '0');
        
        const filename = `fraud-spider-report-${mainNodeName}-${dateString}.pdf`;
        pdf.save(filename);
    } catch (e) {
        console.error("Error saving PDF:", e);
        pdf.save("fraud-spider-report.pdf");
    }
}

// Get all children of a node (recursively)
function getNodeChildren(nodeId, recursive = true) {
    const children = [];
    const directChildren = links
        .filter(link => link.sourceId === nodeId)
        .map(link => link.targetId);
    
    children.push(...directChildren);
    
    if (recursive) {
        directChildren.forEach(childId => {
            children.push(...getNodeChildren(childId, true));
        });
    }
    
    return [...new Set(children)]; // Remove duplicates
}

// Check if a node has any children
function hasChildren(nodeId) {
    return links.some(link => link.sourceId === nodeId);
}

// Toggle visibility of node's children
function toggleNodeChildren(nodeId) {
    const node = nodes.find(n => n.id === nodeId);
    if (!node || !hasChildren(nodeId)) return;

    // Toggle the visibility state for this specific node's children
    node.childrenVisible = !node.childrenVisible;

    // Get all children (recursive) of THIS node only
    const children = getNodeChildren(nodeId, true);

    // Set visibility for all children based on the parent's childrenVisible state
    children.forEach(childId => {
        const childNode = nodes.find(n => n.id === childId);
        if (childNode) {
            childNode.visible = node.childrenVisible;
            // Also reset their childrenVisible state when hiding
            if (!node.childrenVisible) {
                childNode.childrenVisible = true; // Reset so they can be expanded again when parent is shown
            }
        }
    });

    drawNetwork();
    saveState();
}

// Check if a node should be visible
function isNodeVisible(nodeId) {
    const node = nodes.find(n => n.id === nodeId);
    if (!node) return false;
    
    // Root node is always visible
    if (!links.some(link => link.targetId === nodeId)) return true;
    
    // Check if node's visibility is explicitly set
    if (node.hasOwnProperty('visible')) return node.visible;
    
    // Default to visible
    return true;
}

// Drag and drop variables
let isDraggingFromPalette = false;
let dragPreview = null;
let paletteNodeData = null;

// Initialize palette drag and drop
function initializePalette() {
    const paletteNodes = document.querySelectorAll('.palette-node');
    const svg = document.getElementById('network-container');
    const paletteToggle = document.getElementById('palette-toggle');
    const palette = document.getElementById('node-palette');

    // Palette toggle functionality
    let paletteCollapsed = false;
    paletteToggle.addEventListener('click', () => {
        paletteCollapsed = !paletteCollapsed;
        palette.classList.toggle('collapsed', paletteCollapsed);
        paletteToggle.textContent = paletteCollapsed ? 'Show Palette' : 'Hide Palette';
    });

    paletteNodes.forEach(paletteNode => {
        paletteNode.addEventListener('mousedown', startPaletteDrag);
    });

    // Add drop zone listeners to the SVG
    svg.addEventListener('dragover', handleDragOver);
    svg.addEventListener('drop', handleDrop);
    
    // Global mouse events for custom drag
    document.addEventListener('mousemove', handlePaletteDragMove);
    document.addEventListener('mouseup', endPaletteDrag);
}

function startPaletteDrag(event) {
    event.preventDefault();
    
    // Only allow dragging in design mode
    if (isViewMode) return;

    isDraggingFromPalette = true;
    
    // Get node data from the palette item
    const paletteItem = event.currentTarget;
    paletteNodeData = {
        type: paletteItem.getAttribute('data-node-type'),
        name: paletteItem.getAttribute('data-node-name')
    };

    // Create drag preview
    createDragPreview(event, paletteItem);
    
    // Change cursor
    document.body.style.cursor = 'grabbing';
}

function createDragPreview(event, paletteItem) {
    dragPreview = paletteItem.cloneNode(true);
    dragPreview.classList.add('drag-preview');
    dragPreview.style.left = event.clientX + 'px';
    dragPreview.style.top = event.clientY + 'px';
    document.body.appendChild(dragPreview);
}

function handlePaletteDragMove(event) {
    if (!isDraggingFromPalette || !dragPreview) return;
    
    dragPreview.style.left = event.clientX + 'px';
    dragPreview.style.top = event.clientY + 'px';
}

function endPaletteDrag(event) {
    if (!isDraggingFromPalette) return;
    
    // Check if dropped on SVG
    const svg = document.getElementById('network-container');
    const svgRect = svg.getBoundingClientRect();
    
    if (event.clientX >= svgRect.left && event.clientX <= svgRect.right &&
        event.clientY >= svgRect.top && event.clientY <= svgRect.bottom) {
        
        // Calculate position within SVG
        const x = event.clientX - svgRect.left;
        const y = event.clientY - svgRect.top;
        
        // Get the current pan/zoom transform to adjust coordinates
        const transform = panZoomInstance.getPan();
        const zoom = panZoomInstance.getZoom();
        
        const adjustedX = (x - transform.x) / zoom;
        const adjustedY = (y - transform.y) / zoom;
        
        // Create the node
        createNodeFromPalette(adjustedX, adjustedY, paletteNodeData);
    }
    
    // Clean up
    if (dragPreview) {
        document.body.removeChild(dragPreview);
        dragPreview = null;
    }
    
    isDraggingFromPalette = false;
    paletteNodeData = null;
    document.body.style.cursor = '';
}

function handleDragOver(event) {
    if (isDraggingFromPalette) {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'copy';
    }
}

function handleDrop(event) {
    event.preventDefault();
    // The actual drop handling is done in endPaletteDrag
}

function createNodeFromPalette(x, y, nodeData) {
    const typeConfig = NODE_TYPES[nodeData.type] || NODE_TYPES.default;

    let info = '';
    let nodeName = nodeData.name;
    if (nodeData.type === 'entity') {
        info = '||'; // Three empty lines for entity
    } else if (nodeData.type === 'borderBox') {
        nodeName = ''; // Empty name for border boxes
    }
    
    const node = {
        id: `node-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
        name: nodeName,
        x: x,
        y: y,
        color: typeConfig.defaultColor || typeConfig.color,
        size: typeConfig.defaultSize,
        info: info,
        type: nodeData.type,
        childrenVisible: true,
        visible: true,
        // Add default border properties for entities
        borderColor: nodeData.type === 'entity' ? '#000000' : undefined,
        borderWidth: nodeData.type === 'entity' ? '2' : undefined,
        // Add width and height for border boxes
        width: nodeData.type === 'borderBox' ? typeConfig.defaultSize * 2 : undefined,
        height: nodeData.type === 'borderBox' ? typeConfig.defaultSize * 2 : undefined
    };
    
    nodes.push(node);
    drawNetwork();
    saveState();
}

let contextMenu = null;
let contextMenuTarget = null;
let linkContextMenu = null;
let linkContextMenuTarget = null;
let multipleConnectMode = false;
let multipleConnectSourceNode = null;

function updateEditingModeVisual() {
    const networkContainer = document.getElementById('network-container');
    
    // Check if any editing mode is active
    const isEditingMode = connectingMode || 
                         renamingMode || 
                         recolouringBorderBoxMode || 
                         recoloringEntityMode || 
                         renamingLinkMode || 
                         multipleConnectMode;
    
    if (isEditingMode) {
        networkContainer.classList.add('network-container-editing');
    } else {
        networkContainer.classList.remove('network-container-editing');
    }
}


function showContextMenu(event, nodeId) {
    event.preventDefault();
    event.stopPropagation();
    
    contextMenuTarget = nodeId;
    
    if (!contextMenu) {
        console.error("contextMenu element not found!");
        return;
    }
    
    // Get the node to check its type
    const node = nodes.find(n => n.id === nodeId);
    
    // Position the context menu
    contextMenu.style.left = event.clientX + 'px';
    contextMenu.style.top = event.clientY + 'px';
    contextMenu.style.display = 'block';
    
    // Check if it's the master node (first node) to disable delete
    const nodeIndex = nodes.findIndex(node => node.id === nodeId);
    const deleteItem = document.getElementById('context-delete');
    const renameItem = document.getElementById('context-rename');
    
    if (nodeIndex === 0) {
        deleteItem.classList.add('disabled');
    } else {
        deleteItem.classList.remove('disabled');
    }
    
    // Update context menu text based on node type
    if (node && node.type === 'borderBox') {
        renameItem.textContent = 'Edit Border Box';
    } else if (node && node.type === 'entity') {
        renameItem.textContent = 'Edit Entity';
    } else {
        renameItem.textContent = 'Edit Node';
    }
}
function handleContextRename() {

    const targetNodeId = contextMenuTarget; // Save it before hiding
    
    if (!targetNodeId) return;
    
    const nodeToEdit = nodes.find(n => n.id === targetNodeId);
    if (!nodeToEdit) {
        console.error("Node not found:", targetNodeId);
        message_modal.message("Error", "Node not found. Please try again.");
        return;
    }
    
    hideContextMenu();
    
    // Check node type and handle accordingly
    if (nodeToEdit.type === 'borderBox') {
        // Call the border box edit function directly
        const fakeEvent = {
            currentTarget: {
                getAttribute: (attr) => {
                    if (attr === 'data-id') {
                        return targetNodeId;
                    }
                    return null;
                }
            },
            preventDefault: () => {},
            stopPropagation: () => {}
        };
        recolourBorderBox(fakeEvent);
    } else if (nodeToEdit.type === 'entity') {
        // Handle entity editing with full options
        editEntityNode(nodeToEdit);
    } else {
        // Regular rename functionality
        const fakeEvent = {
            currentTarget: {
                getAttribute: (attr) => {
                    if (attr === 'data-id') {
                        return targetNodeId;
                    }
                    return null;
                }
            },
            preventDefault: () => {},
            stopPropagation: () => {}
        };
        renameNode(fakeEvent);
    }
}



function editEntityNode(node) {
    // Parse existing entity info (split by |)
    const infoLines = node.info ? node.info.split('|') : ['', '', ''];
    
    // Get current values or defaults
    const currentColor = node.borderColor || '#000000';
    const currentBorderWidth = node.borderWidth || '2';
    const currentName = node.name || '';

    const nodeIsParent = hasChildren(node.id);
    
    const modalContent = `
        <div class="form-group mb-2">
            <label for="newEntityName"><strong>Entity Name:</strong></label>
            <select class="form-control" id="newEntityName">
                <option value="Claims Validation" ${currentName === 'Claims Validation' ? 'selected' : 'Claims Validation'}>Default Claim validation</option>
                ${entityTypes.map(entity => `<option value="${entity.value}" ${currentName === entity.value ? 'selected' : ''}>${entity.name}</option>`).join('')}
            </select>
        </div>
        <div class="form-group mb-2">
            <label for="entityDetails1"><strong>Entity Details 1:</strong></label>
            <input type="text" class="form-control" id="entityDetails1" value="${infoLines[0] || ''}">
        </div>
        <div class="form-group mb-2">
            <label for="entityDetails2"><strong>Entity Details 2:</strong></label>
            <input type="text" class="form-control" id="entityDetails2" value="${infoLines[1] || ''}">
        </div>
        <div class="form-group mb-2">
            <label for="entityDetails3"><strong>Entity Details 3:</strong></label>
            <input type="text" class="form-control" id="entityDetails3" value="${infoLines[2] || ''}">
        </div>
        <div class="form-group mb-2" style="display: ${nodeIsParent ? 'block' : 'none'};">
            <label for="hazeColour"><strong>Select Haze Colour:</strong></label>
            <select class="form-control" id="hazeColour">
                <option value="">Default - Blue</option>
                ${Object.values(hazeColours).map(colour => `<option value="${colour.value}" ${node.hazeCssStyle === colour.cssStyle ? 'selected' : ''}>${colour.name}</option>`).join('')}
            </select>
        </div>
        <div class="form-group mb-2">
            <label for="entityBorderColor"><strong>Select Border Color:</strong></label>
            <select class="form-control" id="entityBorderColor">
                <option value="#000000" ${currentColor === '#000000' ? 'selected' : ''}>Default Black</option>
                ${colours.map(colour => `<option value="${colour.value}" ${currentColor === colour.value ? 'selected' : ''}>${colour.name}</option>`).join('')}
            </select>
        </div>
        <div class="form-group mb-2">
            <label for="entityBorderWidth"><strong>Select Border Width:</strong></label>
            <select class="form-control" id="entityBorderWidth">
                <option value="1" ${currentBorderWidth === '1' ? 'selected' : ''}>Thin (1px)</option>
                <option value="2" ${currentBorderWidth === '2' ? 'selected' : ''}>Normal (2px)</option>
                <option value="3" ${currentBorderWidth === '3' ? 'selected' : ''}>Medium (3px)</option>
                <option value="4" ${currentBorderWidth === '4' ? 'selected' : ''}>Thick (4px)</option>
                <option value="5" ${currentBorderWidth === '5' ? 'selected' : ''}>Very Thick (5px)</option>
            </select>
        </div>
    `;

    confirm_modal.message(
        'Edit Entity',
        modalContent,
        function() {
            const newName = document.getElementById('newEntityName').value.trim();
            const detail1 = document.getElementById('entityDetails1').value.trim();
            const detail2 = document.getElementById('entityDetails2').value.trim();
            const detail3 = document.getElementById('entityDetails3').value.trim();
            const selectedColor = document.getElementById('entityBorderColor').value;
            const selectedBorderWidth = document.getElementById('entityBorderWidth').value;
            const hazeColour = document.getElementById('hazeColour').value;
            
            if (!newName) {
                message_modal.message("Error", "Entity name is required.");
                return false; // Keep modal open
            }

            if (nodeIsParent) {
                const selectedHaze = Object.values(hazeColours).find(haze => haze.value === hazeColour);
                node.hazeColour = hazeColour;
                node.hazeCssStyle = selectedHaze ? selectedHaze.cssStyle : null;
            }
            
            // Update the node properties
            node.name = newName;
            node.info = `${detail1}|${detail2 || ''}|${detail3 || ''}`;
            node.borderColor = selectedColor;
            node.borderWidth = selectedBorderWidth;
            
            drawNetwork();
            saveState();
        },
        function() {
            confirm_modal.display(false);
        },
        {}
    );
}

function handleContextDelete() {
    const targetNodeId = contextMenuTarget; // Save it before hiding
    
    if (!targetNodeId) return;
    
    const nodeIndex = nodes.findIndex(node => node.id === targetNodeId);
    if (nodeIndex === 0) {
        hideContextMenu();
        return;
    }
    
    hideContextMenu();
    
    // Use the saved target ID
    const nodeToDelete = nodes.find(n => n.id === targetNodeId);
    if (nodeToDelete) {
        const fakeEvent = {
            currentTarget: {
                getAttribute: (attr) => {
                    if (attr === 'data-id') {
                        return targetNodeId;
                    }
                    return null;
                }
            },
            preventDefault: () => {}
        };
        deleteNode(fakeEvent);
    } else {
        console.error("Node not found:", targetNodeId);
        message_modal.message("Error", "Node not found. Please try again.");
    }
}

function hideContextMenu() {
    if (contextMenu) {
        contextMenu.style.display = 'none';
        contextMenuTarget = null;
    }
}

document.addEventListener('DOMContentLoaded', function() {
    contextMenu = document.getElementById('context-menu');
    linkContextMenu = document.getElementById('link-context-menu');
    
    // Add click event listeners for context menu items
    document.getElementById('context-rename').addEventListener('click', function(event) {
        event.stopPropagation();
        handleContextRename();
    });
    
    document.getElementById('context-delete').addEventListener('click', function(event) {
        event.stopPropagation();
        handleContextDelete();
    });
    
    // Add the new node context menu event listener
    document.getElementById('context-add-node').addEventListener('click', function(event) {
        event.stopPropagation();
        handleNodeContextAddNode();
    });
    
    // Link context menu event listeners (keeping existing ones)
    document.getElementById('link-context-rename').addEventListener('click', function(event) {
        event.stopPropagation();
        handleLinkContextRename();
    });
    
    document.getElementById('link-context-delete').addEventListener('click', function(event) {
        event.stopPropagation();
        handleLinkContextDelete();
    });
    
    // Hide context menu when clicking elsewhere
    document.addEventListener('click', function(event) {
        if (contextMenu && !contextMenu.contains(event.target)) {
            hideContextMenu();
        }
        if (linkContextMenu && !linkContextMenu.contains(event.target)) {
            hideLinkContextMenu();
        }
    });
    
    initializePalette();
});


function showLinkContextMenu(event, link) {
    event.preventDefault();
    event.stopPropagation();
    
    linkContextMenuTarget = link;
    
    if (!linkContextMenu) {
        console.error("linkContextMenu element not found!");
        return;
    }
    
    // Position the link context menu
    linkContextMenu.style.left = event.clientX + 'px';
    linkContextMenu.style.top = event.clientY + 'px';
    linkContextMenu.style.display = 'block';
    
    // Hide the regular context menu if it's open
    hideContextMenu();
}

function hideLinkContextMenu() {
    if (linkContextMenu) {
        linkContextMenu.style.display = 'none';
        linkContextMenuTarget = null;
    }
}

function handleLinkContextRename() {
    const targetLink = linkContextMenuTarget; // Save it before hiding
    
    if (!targetLink) return;
    
    hideLinkContextMenu();
    
    // Create a fake event that matches what renameLink expects
    const fakeEvent = {
        target: {
            getAttribute: (attr) => {
                if (attr === 'data-source-id') {
                    return targetLink.sourceId;
                } else if (attr === 'data-target-id') {
                    return targetLink.targetId;
                }
                return null;
            }
        },
        preventDefault: () => {},
        stopPropagation: () => {}
    };
    
    renameLink(fakeEvent);
}

function handleLinkContextDelete() {
    const targetLink = linkContextMenuTarget; // Save it before hiding
    
    if (!targetLink) return;
    
    hideLinkContextMenu();
    
    // Call the delete function with the link's source and target IDs
    deleteLink(targetLink.sourceId, targetLink.targetId);
}

function handleNodeContextAddNode() {
    const targetNodeId = contextMenuTarget; // Save it before hiding
    
    if (!targetNodeId) return;
    
    const sourceNode = nodes.find(n => n.id === targetNodeId);
    if (!sourceNode) {
        console.error("Node not found:", targetNodeId);
        message_modal.message("Error", "Node not found. Please try again.");
        return;
    }
    
    hideContextMenu();
    
    // Show modal to choose single or multiple mode
    const content = `
        <div class="form-group mb-3" style="text-align: center;">
            <p><strong>Choose connection mode from "${sourceNode.name}":</strong></p>
            <div class="btn-group-vertical" style="width: 100%;">
                <a class="btn btn-aviva mb-2" id="single-connect-btn" style="height: 80px; display: flex; align-items: center; justify-content: center; flex-direction: column;">
                    <span>Single Connection</span>
                    <small>Connect one node (shows selection modal)</small>
                </a>
                <a class="btn btn-aviva" id="multiple-connect-btn" style="height: 80px; display: flex; align-items: center; justify-content: center; flex-direction: column;">
                    <span>Multiple Connections</span>
                    <small>Connect multiple nodes (quick mode)</small>
                </a>
            </div>
        </div>
    `;
    
    confirm_modal.message('Add Node Connection', content, null, function() {
        confirm_modal.display(false);
    }, {});
    
    // Add event listeners to the buttons
    document.getElementById('single-connect-btn').addEventListener('click', function() {
        confirm_modal.display(false);
        startSingleConnectFromNode(targetNodeId, sourceNode.name);
    });
    
    document.getElementById('multiple-connect-btn').addEventListener('click', function() {
        confirm_modal.display(false);
        startMultipleConnectFromNode(targetNodeId, sourceNode.name);
    });
}

function startSingleConnectFromNode(nodeId, nodeName) {
    // Set up single connect mode
    connectingMode = true;
    firstNodeToConnect = nodeId;
    connectBtn.textContent = 'Cancel';
    
    // Turn off other modes
    renamingMode = false;
    renameBtn.textContent = 'Rename Node';
    recolouringBorderBoxMode = false;
    document.getElementById('recolourBorderBox-btn').textContent = 'Edit Border Box';
    recoloringEntityMode = false;
    document.getElementById('recolorEntity-btn').textContent = 'Recolor Entity';
    renamingLinkMode = false;
    document.getElementById('renameLink-btn').textContent = 'Edit Link';

    updateEditingModeVisual();
    
    message_modal.message("Single Connect Mode", `Source node "${nodeName}" selected. Click another node to connect with full options.`);
}

function startMultipleConnectFromNode(nodeId, nodeName) {
    // Set up multiple connect mode
    multipleConnectMode = true;
    multipleConnectSourceNode = nodeId;
    connectingMode = true;
    connectBtn.textContent = 'Stop Multiple Connect';
    
    // Turn off other modes
    renamingMode = false;
    renameBtn.textContent = 'Rename Node';
    recolouringBorderBoxMode = false;
    document.getElementById('recolourBorderBox-btn').textContent = 'Edit Border Box';
    recoloringEntityMode = false;
    document.getElementById('recolorEntity-btn').textContent = 'Recolor Entity';
    renamingLinkMode = false;
    document.getElementById('renameLink-btn').textContent = 'Edit Link';

    updateEditingModeVisual();
    
    message_modal.message("Multiple Connect Mode", `Source node "${nodeName}" selected. Click multiple nodes to connect quickly. Click "Stop Multiple Connect" or press ESC to exit.`);
}

function showTooltip(event, node) {

    console.log("showTooltip called for node:", node);
    // Clear any existing timeout
    if (tooltipTimeout) {
        clearTimeout(tooltipTimeout);
    }
    
    // Don't show tooltip if we're in an editing mode or dragging
    if (connectingMode || renamingMode || recoloringEntityMode || recolouringBorderBoxMode || renamingLinkMode || activeNode) {
        return;
    }
    
    // Delay tooltip appearance slightly
    tooltipTimeout = setTimeout(() => {
        createTooltip(event, node);
    }, 300);
}

function createTooltip(event, node) {
    // Remove existing tooltip
    hideTooltip();
    
    // Don't show tooltip for connector nodes or if node has no info
    if (node.type === 'connector' || (!node.info && !node.name)) {
        return;
    }
    
    // Create tooltip element
    tooltip = document.createElement('div');
    tooltip.className = 'node-tooltip';
    
    // Build tooltip content
    let content = '';
    
    // Add node name as title if it exists
    if (node.name && node.name.trim() !== '') {
        content += `<div class="tooltip-title">${escapeHtml(node.name)}</div>`;
    }
    
    // Handle entity nodes with special formatting
    if (node.type === 'entity' && node.info) {
        const infoLines = node.info.split('|');
        
        if (infoLines[0] && infoLines[0].trim() !== '') {
            content += `<div class="tooltip-entity-section">
                <div class="tooltip-label">Section 1:</div>
                <div class="tooltip-value">${escapeHtml(infoLines[0].trim())}</div>
            </div>`;
        }
        
        if (infoLines[1] && infoLines[1].trim() !== '') {
            content += `<div class="tooltip-entity-section">
                <div class="tooltip-label">Section 2:</div>
                <div class="tooltip-value">${escapeHtml(infoLines[1].trim())}</div>
            </div>`;
        }
        
        if (infoLines[2] && infoLines[2].trim() !== '') {
            content += `<div class="tooltip-entity-section">
                <div class="tooltip-label">Section 3:</div>
                <div class="tooltip-value">${escapeHtml(infoLines[2].trim())}</div>
            </div>`;
        } 
    }else if (node.info && node.info.trim() !== '') {
            // Regular node info with each item on a new line
            const infoLines = node.info.split('\n').map(line => escapeHtml(line.trim())).join('<br>');
            content += `<div class="tooltip-section">
                <div class="tooltip-label">Info:</div>
                <div class="tooltip-value">${infoLines}</div>
            </div>`;
        }
    
    // Add node type
    if (node.type && node.type !== 'default') {
        const typeName = node.type.charAt(0).toUpperCase() + node.type.slice(1).replace(/([A-Z])/g, ' $1');
        content += `<div class="tooltip-section">
            <div class="tooltip-label">Type:</div>
            <div class="tooltip-value">${escapeHtml(typeName)}</div>
        </div>`;
    }
    
    // Add connection count
    const connectionCount = links.filter(link => 
        link.sourceId === node.id || link.targetId === node.id
    ).length;
    
    if (connectionCount > 0) {
        content += `<div class="tooltip-section">
            <div class="tooltip-label">Links:</div>
            <div class="tooltip-value">${connectionCount}</div>
        </div>`;
    }
    
    // If no meaningful content, don't show tooltip
    if (!content) {
        return;
    }
    
    tooltip.innerHTML = content;
    document.body.appendChild(tooltip);
    
    // Position tooltip
    positionTooltip(event);
}

function positionTooltip(event) {
    if (!tooltip) return;
    
    const mouseX = event.clientX;
    const mouseY = event.clientY;
    const tooltipRect = tooltip.getBoundingClientRect();
    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;
    
    let left = mouseX + 17; // Offset from cursor
    let top = mouseY - tooltipRect.height -4; // Position above cursor
    let isAbove = true;
    
    // Check if tooltip goes off the right edge
    if (left + tooltipRect.width > windowWidth - 10) {
        left = mouseX - tooltipRect.width - 15; // Position to the left of cursor
    }
    
    // Check if tooltip goes off the top edge
    if (top < 10) {
        top = mouseY + 15; // Position below cursor
        isAbove = false;
    }
    
    // Check if tooltip goes off the bottom edge
    if (top + tooltipRect.height > windowHeight - 10) {
        top = mouseY - tooltipRect.height - 15; // Position above cursor
        isAbove = true;
    }
    
    // Ensure tooltip doesn't go off the left edge
    if (left < 10) {
        left = 10;
    }
    
    tooltip.style.left = left + 'px';
    tooltip.style.top = top + 'px';
    
}

function updateTooltipPosition(event) {
    if (tooltip) {
        positionTooltip(event);
    }
}

function hideTooltip() {
    if (tooltipTimeout) {
        clearTimeout(tooltipTimeout);
        tooltipTimeout = null;
    }
    
    if (tooltip) {
        document.body.removeChild(tooltip);
        tooltip = null;
    }
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Hide tooltip when scrolling or clicking
document.addEventListener('scroll', hideTooltip);
document.addEventListener('click', hideTooltip);
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        hideTooltip();
    }
});

// Add these variables with your other global variables
let searchTimeout = null;
let highlightedNode = null;

// Update the initializeSearch function to ensure proper initialization:
function initializeSearch() {
    
    const searchInput = document.getElementById('node-search');
    const searchBtn = document.getElementById('search-btn');
    const clearSearchBtn = document.getElementById('clear-search-btn');
    const searchResults = document.getElementById('search-results');

    // Search input event listeners
    searchInput.addEventListener('input', function() {
        
        clearTimeout(searchTimeout);
        const query = this.value.trim();
        
        if (query.length === 0) {
            hideSearchResults();
            showClearButton(false);
            return;
        }

        showClearButton(true);
        
        // Debounce search
        searchTimeout = setTimeout(() => {
            performSearch(query);
        }, 300);
    });

    // Enter key to search
    searchInput.addEventListener('keydown', function(event) {
        if (event.key === 'Enter') {
            event.preventDefault();
            const query = this.value.trim();
            if (query) {
                const results = searchNodes(query);
                if (results.length > 0) {
                    selectNode(results[0]);
                }
            }
        }
        
        // Arrow key navigation in search results
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            navigateSearchResults(event.key === 'ArrowDown' ? 1 : -1);
        }
        
        if (event.key === 'Escape') {
            hideSearchResults();
        }
    });

    // Search button click
    searchBtn.addEventListener('click', function() {
        const query = searchInput.value.trim();
        if (query) {
            const results = searchNodes(query);
            if (results.length > 0) {
                selectNode(results[0]);
            } else {
                message_modal.message("No Results", `No nodes found matching "${query}"`);
            }
        }
    });

    // Clear search button
    clearSearchBtn.addEventListener('click', function() {
        clearSearch();
    });

    // Hide search results when clicking outside
    document.addEventListener('click', function(event) {
        if (!searchInput.contains(event.target) && 
            !searchResults.contains(event.target) && 
            !searchBtn.contains(event.target) && 
            !clearSearchBtn.contains(event.target)) {
            hideSearchResults();
        }
    });

}

// Make sure initializeSearch is called after DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Add a small delay to ensure all elements are rendered
    setTimeout(() => {
        initializeSearch();
    }, 100);
});

// Also call it when the window loads as a backup
window.addEventListener('load', function() {
    if (!document.getElementById('node-search').hasAttribute('data-search-initialized')) {
        initializeSearch();
        document.getElementById('node-search').setAttribute('data-search-initialized', 'true');
    }
});
function performSearch(query) {
    const results = searchNodes(query);
    displaySearchResults(results);
}

function searchNodes(query) {
    if (!query || query.length < 1) return [];
    
    const searchTerm = query.toLowerCase();
    const results = [];
    
    nodes.forEach(node => {
        let score = 0;
        let matchType = '';
        
        // Skip connector nodes
        if (node.type === 'connector') return;
        
        // Search in node name
        if (node.name && node.name.toLowerCase().includes(searchTerm)) {
            if (node.name.toLowerCase().startsWith(searchTerm)) {
                score += 100; // Exact start match gets highest priority
            } else {
                score += 50; // Contains match
            }
            matchType = 'name';
        }
        
        // Search in node info
        if (node.info && node.info.toLowerCase().includes(searchTerm)) {
            score += 25;
            if (!matchType) matchType = 'info';
        }
        
        // Search in node type
        if (node.type && node.type.toLowerCase().includes(searchTerm)) {
            score += 10;
            if (!matchType) matchType = 'type';
        }
        
        if (score > 0) {
            results.push({
                node: node,
                score: score,
                matchType: matchType
            });
        }
    });
    
    // Sort by score (highest first)
    results.sort((a, b) => b.score - a.score);
    
    return results;
}

function displaySearchResults(results) {
    const searchResults = document.getElementById('search-results');
    
    if (!searchResults) {
        console.error("Search results element not found");
        return;
    }
    
    if (results.length === 0) {
        searchResults.innerHTML = '<div class="search-result-item" style="justify-content: center;"><div class="search-result-name">No nodes found</div></div>';
        searchResults.style.display = 'block';
        return;
    }
    
    const html = results.slice(0, 10).map((result, index) => { // Limit to 10 results
        const node = result.node;
        const typeName = node.type ? 
            node.type.charAt(0).toUpperCase() + node.type.slice(1).replace(/([A-Z])/g, ' $1') : 
            'Unknown';
        
        let infoText = '';
        if (node.info) {
            if (node.type === 'entity') {
                const infoLines = node.info.split('|');
                infoText = infoLines.filter(line => line.trim()).join(' • ');
            } else {
                infoText = node.info;
            }
            
            // Limit info text length
            if (infoText.length > 80) {
                infoText = infoText.substring(0, 77) + '...';
            }
        }
        
        return `
            <div class="search-result-item" data-node-id="${node.id}" data-index="${index}">
                <div class="search-result-content">
                    <div class="search-result-name">${escapeHtml(node.name || 'Unnamed Node')}</div>
                    ${infoText ? `<div class="search-result-info">${escapeHtml(infoText)}</div>` : ''}
                </div>
                <div class="search-result-type">${typeName}</div>
            </div>
        `;
    }).join('');
    
    searchResults.innerHTML = html;
    searchResults.style.display = 'block';
    
    
    // Add click listeners to search results
    searchResults.querySelectorAll('.search-result-item').forEach(item => {
        item.addEventListener('click', function() {
            const nodeId = this.getAttribute('data-node-id');
            const node = nodes.find(n => n.id === nodeId);
            if (node) {
                selectNode({ node: node });
            }
        });
    });
}


function navigateSearchResults(direction) {
    const searchResults = document.getElementById('search-results');
    const items = searchResults.querySelectorAll('.search-result-item');
    
    if (items.length === 0) return;
    
    let currentIndex = -1;
    
    // Find currently selected item
    items.forEach((item, index) => {
        if (item.classList.contains('selected')) {
            currentIndex = index;
            item.classList.remove('selected');
        }
    });
    
    // Calculate new index
    currentIndex += direction;
    if (currentIndex < 0) currentIndex = items.length - 1;
    if (currentIndex >= items.length) currentIndex = 0;
    
    // Select new item
    items[currentIndex].classList.add('selected');
    items[currentIndex].scrollIntoView({ block: 'nearest' });
}

function selectNode(result) {
    const node = result.node;
    
    // Hide search results
    hideSearchResults();
    
    // Clear any existing highlight
    clearNodeHighlight();
    
    // Check if node is visible
    if (!isNodeVisible(node.id)) {
        message_modal.message("Node Hidden", `The node "${node.name}" is currently hidden. Would you like to show it?`, 
            function() {
                // Make the node visible by showing all parent chains
                makeNodeVisible(node.id);
                moveToNode(node);
            },
            function() {
                message_modal.display(false);
            }
        );
        return;
    }
    
    moveToNode(node);
}

function makeNodeVisible(nodeId) {
    const node = nodes.find(n => n.id === nodeId);
    if (!node) return;
    
    // Find all parent nodes that might be hiding this node
    const parentLinks = links.filter(link => link.targetId === nodeId);
    
    parentLinks.forEach(parentLink => {
        const parentNode = nodes.find(n => n.id === parentLink.sourceId);
        if (parentNode) {
            // Make sure parent's children are visible
            parentNode.childrenVisible = true;
            
            // Recursively make parent visible if it's hidden
            if (!isNodeVisible(parentNode.id)) {
                makeNodeVisible(parentNode.id);
            }
        }
    });
    
    // Make the target node visible
    node.visible = true;
    
    drawNetwork();
}

function moveToNode(node) {
    if (!panZoomInstance) {
        console.error("Pan/zoom instance not found");
        return;
    }
    
    // Calculate the center of the viewport
    const containerRect = svg.getBoundingClientRect();
    const centerX = containerRect.width / 2;
    const centerY = containerRect.height / 2;
    
    // Calculate the transform needed to center the node
    const currentZoom = panZoomInstance.getZoom();
    const targetX = centerX - (node.x * currentZoom);
    const targetY = centerY - (node.y * currentZoom);
    
    // Pan to the node with animation
    panZoomInstance.pan({ x: targetX, y: targetY });
    
    // Highlight the node
    highlightNode(node);
    
    // Show success message
    message_modal.message("Node Found", `Moved to node: "${node.name}"`);
}

function highlightNode(node) {
    // Clear any existing highlight
    clearNodeHighlight();
    
    // Add highlight class to the node
    setTimeout(() => {
        const nodeElements = document.querySelectorAll(`[data-id="${node.id}"]`);
        nodeElements.forEach(element => {
            element.classList.add('node-highlight');
        });
        
        highlightedNode = node.id;
        
        // Remove highlight after animation
        setTimeout(() => {
            clearNodeHighlight();
        }, 2000);
    }, 100);
}

function clearNodeHighlight() {
    if (highlightedNode) {
        const nodeElements = document.querySelectorAll(`[data-id="${highlightedNode}"]`);
        nodeElements.forEach(element => {
            element.classList.remove('node-highlight');
        });
        highlightedNode = null;
    }
}

function hideSearchResults() {
    const searchResults = document.getElementById('search-results');
    if (searchResults) {
        searchResults.style.display = 'none';
    }
}

function showClearButton(show) {
    const clearBtn = document.getElementById('clear-search-btn');
    if (clearBtn) {
        clearBtn.style.display = show ? 'block' : 'none';
    }
}

function clearSearch() {
    const searchInput = document.getElementById('node-search');
    const searchResults = document.getElementById('search-results');
    
    if (searchInput) searchInput.value = '';
    if (searchResults) searchResults.style.display = 'none';
    
    showClearButton(false);
    clearNodeHighlight();
}

// // Initialize search when DOM is loaded
// document.addEventListener('DOMContentLoaded', function() {
//     // Your existing initialization code...

// });

function toggleDropdown(menuId) {
    var menus = document.querySelectorAll('.dropdown-content');
    menus.forEach(menu => {
      if (menu.id === menuId) {
        menu.style.display = menu.style.display === 'block' ? 'none' : 'block';
      } else {
        menu.style.display = 'none';
      }
    });
  }

  window.onclick = function(event) {
    if (!event.target.matches('.dropdown button')) {
      var dropdowns = document.querySelectorAll('.dropdown-content');
      dropdowns.forEach(dd => dd.style.display = 'none');
    }
  }

  function toggleDropdown(menuId) {
              var menus = document.querySelectorAll('.dropdown-content');
              menus.forEach(menu => {
                if (menu.id === menuId) {
                  menu.style.display = menu.style.display === 'block' ? 'none' : 'block';
                } else {
                  menu.style.display = 'none';
                }
              });
            }
          
            window.onclick = function(event) {
              if (!event.target.matches('.dropdown button')) {
                var dropdowns = document.querySelectorAll('.dropdown-content');
                dropdowns.forEach(dd => dd.style.display = 'none');
              }
            }
            

            function showPalette() {
                const palette = document.getElementById('node-palette');
                palette.classList.add('active');
            }

// Add this to your existing initialization code
document.addEventListener('DOMContentLoaded', function() {
    // Your existing initialization code...
    
    // Initialize the palette
    initializeSearch();
    initializePalette();

    
});

