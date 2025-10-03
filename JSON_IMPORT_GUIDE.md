# JSON Import Guide for Fraud Spider

## Overview
You can now automatically create fraud webs by importing JSON files! This is perfect for quickly building complex relationship networks.

## How to Import

### Method 1: Using the Menu
1. Click **File** menu → **Import JSON (Ctrl + Alt + i)**
2. Select your JSON file
3. The web will be automatically created

### Method 2: Keyboard Shortcut
Press **Ctrl + Alt + I** to open the file picker

## JSON Structure

### Basic Template
```json
{
  "webName": "Your Web Name Here",
  "nodes": [
    {
      "name": "Node Name",
      "type": "node_type",
      "x": 400,
      "y": 300,
      "info": "Additional information",
      "color": "#28a745",
      "size": 3
    }
  ],
  "links": [
    {
      "source": "Source Node Name",
      "target": "Target Node Name",
      "name": "Relationship Type",
      "linkColor": "#666",
      "linkStyle": "solid"
    }
  ]
}
```

### Available Node Types
- `key_person` - Key person (larger icon)
- `person` - Regular person
- `telephone` - Phone number
- `location` - Location/place
- `address` - Street address
- `email` - Email address
- `company` - Company/organization
- `car` - Car
- `suv` - SUV vehicle
- `van` - Van
- `lorry` - Lorry/truck
- `motorBike` - Motorcycle
- `moped` - Moped
- `claim` - Insurance claim
- `policy` - Insurance policy
- `entity` - Custom entity (rectangular box)
- `borderBox` - Border box (grouping container)
- `connector` - Connector node

### Node Properties
- **name** (required): Display name
- **type** (required): Node type from list above
- **x**: X coordinate (default: random)
- **y**: Y coordinate (default: random)
- **info**: Additional information (tooltip text)
- **color**: Hex color code (default: type-specific)
- **size**: Node size (default: 3)
- **borderColor**: Border color (for entities/borderBox)
- **borderWidth**: Border width (for entities/borderBox)
- **width**: Width (for borderBox)
- **height**: Height (for borderBox)

### Link Properties
- **source** (required): Source node name (must match exactly)
- **target** (required): Target node name (must match exactly)
- **name**: Link label/relationship type
- **linkColor**: Hex color code (default: #666)
- **linkStyle**: "solid", "dashed", or "dotted" (default: solid)

### Color Options
- Red: `#F44336`
- Green: `#4CAF50`
- Blue: `#2196F3`
- Amber: `#FF6B35`
- Grey: `#666`
- Black: `#000000`

## Example: Insurance Fraud Ring

See `fraud_ring_example.json` for a complete working example featuring:
- 15 nodes (people, vehicles, claims, locations)
- 18 links showing relationships
- A border box grouping the fraud ring members
- Color-coded connections showing different relationship types

### Key Features in Example
1. **John Smith** (key person) - Central organizer
2. **Multiple claims** linked to ABC Insurance
3. **Vehicles** connected to accident locations
4. **Medical fraud** through Dr. Fraud Clinic
5. **Border box** highlighting the fraud ring members

## Tips for Creating JSON Webs

1. **Plan Your Layout**: Use X/Y coordinates between 0-1200 for good spacing
2. **Use Consistent Naming**: Link source/target must match node names exactly
3. **Color Code Relationships**: Use different colors for different relationship types
4. **Group with Border Boxes**: Create visual groupings with borderBox type
5. **Add Info Fields**: Include details that show on hover
6. **Test Incrementally**: Start small and add complexity

## Automation Ideas

You can generate these JSON files from:
- Database queries
- Spreadsheets (Excel/CSV converted to JSON)
- Case management systems
- Investigation reports
- Automated analysis tools

## Troubleshooting

**Import fails**: Check JSON is valid (use JSONLint.com)
**Nodes missing**: Verify node type is in the available types list
**Links not showing**: Ensure source/target names match node names exactly
**Wrong positions**: Adjust x/y values (0-1200 recommended range)
