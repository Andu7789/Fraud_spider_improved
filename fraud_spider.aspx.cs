using System;
using System.Collections.Generic; 
using System.Configuration; 
using System.Data; 
using System.Data.SqlClient;
using System.Web; 
using System.Security.Cryptography;
using Newtonsoft.Json;
using System.Web.Services;
using System.Web.UI; 
using System.Web.UI.WebControls; 
using System.Windows.Forms;
using System.Diagnostics; 

public partial class _Default : System.Web.UI.Page
{

    MasterPage master = new MasterPage();

    private const string APPLICATION = "FRAUD SPIDER";
    private const string FRAUD_SPIDER_NODES = "dbo.FRAUD_SPIDER_NODES";
    private const string FRAUD_SPIDER_LINKS = "dbo.FRAUD_SPIDER_LINKS";
    private const string FRAUD_SPIDER_WEBS = "dbo.FRAUD_SPIDER_WEBS";

    protected void Page_Load(object sender, EventArgs e)
    {
        try{

            if (!IsPostBack)
            {
                if (master.CheckAccess("FRAUD_SPIDER_STD"))
                {
                    Master.lbl_App_Text = "Fraud Spider";
                    Master.lbl_Sidebar = Master.lbl_App_Text;
                    DataTable dt = Master.GetUser(HttpContext.Current.User.Identity.Name.ToString().ToUpper().Split('\\')[1]);
                    DataRow row = dt.Rows[0];

                    Master.lbl_Text = row["forename"].ToString() + ' ' + row["surname"].ToString();
                    Master.lbl_Env_Text = row["environment"].ToString();
                    Master.lbl_DateTime_Text = DateTime.Today.ToShortDateString();

                    //If checking for additional access level to load admin sections include below code
                     if (master.CheckAccess("APP_SPECIFIC_HIGHER_ACCESS"))
                    {
                        ScriptManager.RegisterStartupScript(this, this.GetType(), "function description", "function name(true);", true);
                    };
                }
                else
                {
                    Response.Redirect("~/NoAccess.aspx");
                }

            };

        }  catch (SqlException ex) {
            master.Handle_Error_CAT(ex, APPLICATION);
        } catch (Exception ex) {
            master.Handle_Error_CAT(ex, APPLICATION);
        }
    }

    [WebMethod]
    public static string CheckWebNameExists(string post_data)
    {
        MasterPage master = new MasterPage();
        try
        {
            var pd = JsonConvert.DeserializeObject<Dictionary<string, string>>(post_data);
            string webName = pd["webName"];

            string query = "SELECT COUNT(*) FROM " + FRAUD_SPIDER_WEBS + " WHERE WEB_NAME = @webName";
            Dictionary<string, string> parameters = new Dictionary<string, string> { { "@webName", webName } };
            
            DataTable dt = master.DataTableFromSQL(query, parameters);
            bool exists = Convert.ToInt32(dt.Rows[0][0]) > 0;

            return JsonConvert.SerializeObject(new { success = true, exists = exists });
        }
        catch (Exception ex)
        {
            master.Handle_Error_CAT(ex, APPLICATION);
            return JsonConvert.SerializeObject(new { success = false, error = ex.Message });
        }
    }

    [WebMethod]
    public static string SaveWeb(string post_data)
    {
        MasterPage master = new MasterPage();
        try
        {
            var pd = JsonConvert.DeserializeObject<Dictionary<string, object>>(post_data);
            string webName = pd["webName"].ToString();
            bool overwrite = pd.ContainsKey("overwrite") ? Convert.ToBoolean(pd["overwrite"]) : false;
            
            if (overwrite)
            {
                // Delete existing web if overwriting
                string deleteWeb = "DELETE FROM " + FRAUD_SPIDER_WEBS + " WHERE WEB_NAME = @webName";
                string deleteNodes = "DELETE FROM " + FRAUD_SPIDER_NODES + " WHERE WEB_ID IN (SELECT WEB_ID FROM " + FRAUD_SPIDER_WEBS + " WHERE WEB_NAME = @webName)";
                string deleteLinks = "DELETE FROM " + FRAUD_SPIDER_LINKS + " WHERE WEB_ID IN (SELECT WEB_ID FROM " + FRAUD_SPIDER_WEBS + " WHERE WEB_NAME = @webName)";
                
                Dictionary<string, string> deleteParams = new Dictionary<string, string> { { "@webName", webName } };
                master.RunSQL(deleteLinks, deleteParams);
                master.RunSQL(deleteNodes, deleteParams);
                master.RunSQL(deleteWeb, deleteParams);
            }

            // Continue with existing save logic
            var nodes = JsonConvert.DeserializeObject<List<Dictionary<string, object>>>(pd["nodes"].ToString());
            var links = JsonConvert.DeserializeObject<List<Dictionary<string, object>>>(pd["links"].ToString());
            string webId = "WEB_" + DateTime.Now.Ticks;
            string user = HttpContext.Current.User.Identity.Name.ToString().ToUpper().Split('\\')[1];

            // Insert web record
            // string insertWeb = "INSERT INTO " + FRAUD_SPIDER_WEBS + " (WEB_ID, WEB_NAME, CREATED_BY) VALUES (@webId, @webName, @user)";
            
            string insertWeb = "INSERT INTO " + FRAUD_SPIDER_WEBS + " (WEB_ID, WEB_NAME, CREATED_BY) VALUES (@webId, @webName, @user)";
            Dictionary<string, string> webParams = new Dictionary<string, string> {
                { "@webId", webId },
                { "@webName", webName },
                { "@user", user },
                { "@linkColor", "#666" },  // Default link color
                { "@linkStyle", "solid" }  // Default link style
            };
            master.RunSQL(insertWeb, webParams);

            string insertLink = "INSERT INTO " + FRAUD_SPIDER_LINKS + " (WEB_ID, SOURCE_NODE_ID, TARGET_NODE_ID, LINK_NAME, CREATED_BY, LINK_COLOR, LINK_STYLE) " +
            "VALUES (@webId, @sourceId, @targetId, @linkName, @user, @linkColor, @linkStyle)";

            // Insert nodes
            // Insert nodes
            foreach (var node in nodes)
            {
                string insertNode = "INSERT INTO " + FRAUD_SPIDER_NODES + 
                    " (WEB_ID, NODE_ID, NAME, X_COORD, Y_COORD, COLOR, SIZE, INFO, NODE_TYPE, WIDTH, HEIGHT, BORDER_COLOR, BORDER_STYLE, BORDER_WIDTH, CREATED_BY, HAZECSSSTYLE, TEXTCOLOUR) " +
                    " VALUES (@webId, @nodeId, @name, @xCoord, @yCoord, @color, @size, @info, @nodeType, " +
                    " CASE WHEN @width = '' THEN NULL ELSE CAST(@width AS DECIMAL(10,4)) END, " +
                    " CASE WHEN @height = '' THEN NULL ELSE CAST(@height AS DECIMAL(10,4)) END, " +
                    " @borderColor, @borderStyle, @borderWidth, @user, @hazeCssStyle, @textColour)";

                object nodeId = null, nodeName = null, nodeX = null, nodeY = null, nodeColor = null, nodeSize = null, nodeInfo = null, nodeType = null, width = null, height = null;
                if (node != null)
                {
                    node.TryGetValue("id", out nodeId);
                    node.TryGetValue("name", out nodeName);
                    node.TryGetValue("x", out nodeX);
                    node.TryGetValue("y", out nodeY);
                    node.TryGetValue("color", out nodeColor);
                    node.TryGetValue("size", out nodeSize);
                    node.TryGetValue("info", out nodeInfo);
                    node.TryGetValue("type", out nodeType);
                    node.TryGetValue("width", out width);
                    node.TryGetValue("height", out height);

                }

                // Create parameters with string types (as expected by RunSQL)
                Dictionary<string, string> nodeParams = new Dictionary<string, string> {
                    { "@webId", webId },
                    { "@nodeId", (nodeId ?? "").ToString() },
                    { "@name", (nodeName ?? "").ToString() },
                    { "@xCoord", (nodeX ?? "").ToString() },
                    { "@yCoord", (nodeY ?? "").ToString() },
                    { "@color", (nodeColor ?? "").ToString() },
                    { "@size", (nodeSize ?? "").ToString() },
                    { "@info", (nodeInfo ?? "").ToString() },
                    { "@nodeType", (nodeType ?? "").ToString() },
                    { "@width", (width ?? "").ToString() },      // Use null coalescing before ToString()
                    { "@height", (height ?? "").ToString() },    // Use null coalescing before ToString()
                    { "@user", user },
                    { "@borderColor", (node.ContainsKey("borderColor") ? node["borderColor"] : "#000000").ToString() },
                    { "@borderStyle", (node.ContainsKey("borderStyle") ? node["borderStyle"] : "solid").ToString() },
                    { "@borderWidth", (node.ContainsKey("borderWidth") ? node["borderWidth"] : "2").ToString() },
                    { "@hazeCssStyle", (node.ContainsKey("hazeCssStyle") ? node["hazeCssStyle"] : "parent-node-glow-blue").ToString() },
                    { "@textColour", (node.ContainsKey("textColour") ? node["textColour"] : "#000000").ToString() }
                };

                master.RunSQL(insertNode, nodeParams);
            }

            foreach (var link in links)
            {
                object sourceId = null, targetId = null, linkName = null, linkColor = null, linkStyle = null;
                if (link != null)
                {
                    link.TryGetValue("sourceId", out sourceId);
                    link.TryGetValue("targetId", out targetId);
                    link.TryGetValue("name", out linkName); // Get the link name
                    link.TryGetValue("linkColor", out linkColor);
                    link.TryGetValue("linkStyle", out linkStyle);
                }

                Dictionary<string, string> linkParams = new Dictionary<string, string> {
                    { "@webId", webId },
                    { "@sourceId", (sourceId ?? "").ToString() },
                    { "@targetId", (targetId ?? "").ToString() },
                    { "@linkName", (linkName ?? "").ToString() },
                    { "@linkColor", (linkColor ?? "#666").ToString() },
                    { "@linkStyle", (linkStyle ?? "solid").ToString() },
                    { "@user", user }
                };
                master.RunSQL(insertLink, linkParams);
            }

            return JsonConvert.SerializeObject(new { success = true, webId = webId });
        }
        catch (Exception ex)
        {
            master.Handle_Error_CAT(ex, APPLICATION);
            return JsonConvert.SerializeObject(new { success = false, error = ex.Message });
        }
    }

    [WebMethod]
    public static string LoadWeb(string post_data)
    {
        MasterPage master = new MasterPage();
        try
        {
            var pd = JsonConvert.DeserializeObject<Dictionary<string, string>>(post_data);
            string webName = pd["webName"];

            // First get the WEB_ID using the web name
            string webIdQuery = "SELECT WEB_ID FROM " + FRAUD_SPIDER_WEBS + " WHERE WEB_NAME = @webName";
            Dictionary<string, string> webParams = new Dictionary<string, string> { { "@webName", webName } };
            DataTable webDt = master.DataTableFromSQL(webIdQuery, webParams);

            if (webDt.Rows.Count == 0)
            {
                return JsonConvert.SerializeObject(new { success = false, error = "Web not found with name: " + webName });
            }

            string webId = webDt.Rows[0]["WEB_ID"].ToString();

            string nodesQuery = "SELECT NODE_ID, NAME, X_COORD, Y_COORD, COLOR, SIZE, INFO, NODE_TYPE, WIDTH, HEIGHT, " +
                   "ISNULL(BORDER_COLOR, '#000000') as BORDER_COLOR, " +
                   "ISNULL(BORDER_STYLE, 'solid') as BORDER_STYLE, " +
                   "ISNULL(BORDER_WIDTH, '2') as BORDER_WIDTH, HAZECSSSTYLE, TEXTCOLOUR " +
                   "FROM " + FRAUD_SPIDER_NODES + " WHERE WEB_ID = @webId ORDER BY CREATED_DATE";

            string linksQuery = "SELECT SOURCE_NODE_ID, TARGET_NODE_ID, LINK_NAME, ISNULL(LINK_COLOR, '#666') as LINK_COLOR, ISNULL(LINK_STYLE, 'solid') as LINK_STYLE FROM "+
            FRAUD_SPIDER_LINKS + " WHERE WEB_ID = @webId";

            Dictionary<string, string> parameters = new Dictionary<string, string> { { "@webId", webId } };

            DataTable nodes = master.DataTableFromSQL(nodesQuery, parameters);
            DataTable links = master.DataTableFromSQL(linksQuery, parameters);

            var nodesList = new List<Dictionary<string, object>>();
            var linksList = new List<Dictionary<string, object>>();

            

            foreach (DataRow row in nodes.Rows)
            {
                nodesList.Add(new Dictionary<string, object> {
                    { "NODE_ID", row["NODE_ID"].ToString() },
                    { "NAME", row["NAME"].ToString() },
                    { "X_COORD", row["X_COORD"].ToString() },
                    { "Y_COORD", row["Y_COORD"].ToString() },
                    { "COLOR", row["COLOR"].ToString() },
                    { "SIZE", row["SIZE"].ToString() },
                    { "INFO", row["INFO"].ToString() },
                    { "NODE_TYPE", row["NODE_TYPE"].ToString() }, // Added missing comma here
                    { "WIDTH", row["WIDTH"] == DBNull.Value ? null : row["WIDTH"].ToString() },
                    { "HEIGHT", row["HEIGHT"] == DBNull.Value ? null : row["HEIGHT"].ToString() },
                    { "BORDER_COLOR", row["BORDER_COLOR"].ToString() },
                    { "BORDER_STYLE", row["BORDER_STYLE"].ToString() },
                    { "BORDER_WIDTH", row["BORDER_WIDTH"].ToString() },
                    { "HAZECSSSTYLE", row["HAZECSSSTYLE"].ToString() },
                    { "TEXTCOLOUR", row["TEXTCOLOUR"].ToString() }
                });
            }

            foreach (DataRow row in links.Rows)
            {
                linksList.Add(new Dictionary<string, object> {
                { "SOURCE_NODE_ID", row["SOURCE_NODE_ID"].ToString() },
                { "TARGET_NODE_ID", row["TARGET_NODE_ID"].ToString() },
                { "NAME", row["LINK_NAME"].ToString() },
                { "LINK_COLOR", row["LINK_COLOR"].ToString() },
                { "LINK_STYLE", row["LINK_STYLE"].ToString() }
                });
            }

            return JsonConvert.SerializeObject(new { 
                success = true, 
                nodes = nodesList,
                links = linksList
            });
        }
        catch (Exception ex)
        {
            master.Handle_Error_CAT(ex, APPLICATION);
            return JsonConvert.SerializeObject(new { success = false, error = ex.Message });
        }
    }

    [WebMethod]
    public static string GetAllWebNames()
    {
        MasterPage master = new MasterPage();
        try
        {
            string query = "SELECT WEB_NAME FROM " + FRAUD_SPIDER_WEBS + " ORDER BY WEB_NAME";
            // DataTable dt = master.DataTableFromSQL(query, null);
             DataTable refDt = master.DataTableFromSQL(query);

            var webNames = new List<string>();
            foreach (DataRow row in refDt.Rows)
            {
                webNames.Add(row["WEB_NAME"].ToString());
            }

            return JsonConvert.SerializeObject(new { success = true, webNames = webNames });
        }
        catch (Exception ex)
        {
            master.Handle_Error_CAT(ex, APPLICATION);
            return JsonConvert.SerializeObject(new { success = false, error = ex.Message });
        }
    }

    [WebMethod]
    public static string DeleteWeb(string post_data)
    {
        MasterPage master = new MasterPage();
        try
        {
            var pd = JsonConvert.DeserializeObject<Dictionary<string, string>>(post_data);
            string webName = pd["webName"];

            // Delete web and related data
            string deleteLinks = "DELETE FROM " + FRAUD_SPIDER_LINKS + " WHERE WEB_ID IN (SELECT WEB_ID FROM " + FRAUD_SPIDER_WEBS + " WHERE WEB_NAME = @webName)";
            string deleteNodes = "DELETE FROM " + FRAUD_SPIDER_NODES + " WHERE WEB_ID IN (SELECT WEB_ID FROM " + FRAUD_SPIDER_WEBS + " WHERE WEB_NAME = @webName)";
            string deleteWeb = "DELETE FROM " + FRAUD_SPIDER_WEBS + " WHERE WEB_NAME = @webName";

            Dictionary<string, string> deleteParams = new Dictionary<string, string> { { "@webName", webName } };
            
            master.RunSQL(deleteLinks, deleteParams);
            master.RunSQL(deleteNodes, deleteParams);
            master.RunSQL(deleteWeb, deleteParams);

            return JsonConvert.SerializeObject(new { success = true });
        }
        catch (Exception ex)
        {
            master.Handle_Error_CAT(ex, APPLICATION);
            return JsonConvert.SerializeObject(new { success = false, error = ex.Message });
        }
    }
}


