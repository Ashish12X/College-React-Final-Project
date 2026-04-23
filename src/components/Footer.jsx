import { Link } from "react-router-dom";
import { Github, Twitter, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{ 
      padding: "80px 0 40px", 
      borderTop: "1px solid var(--border)",
      background: "rgba(26, 16, 8, 0.4)",
      marginTop: "auto"
    }}>
      <div className="container" style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: "48px",
        marginBottom: "64px"
      }}>
        {/* Brand & Mission */}
        <div>
          <Link to="/" style={{ 
            display: "inline-block", 
            fontFamily: "var(--font-display)", 
            fontSize: "1.5rem", 
            fontWeight: 800, 
            marginBottom: "20px" 
          }}>
            <span className="gradient-text">ByteBite</span>
          </Link>
          <p style={{ color: "var(--text-muted)", fontSize: "14px", lineHeight: 1.7 }}>
            Decoding the molecular language of flavor to bridge the gap between nutrition science and culinary satisfaction.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 style={{ marginBottom: "20px", fontSize: "16px" }}>Platform</h4>
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "12px" }}>
            <li><Link to="/deconstruct" style={{ color: "var(--text-muted)", fontSize: "14px" }} className="hover-link">AI Deconstruction</Link></li>
            <li><Link to="/substitute" style={{ color: "var(--text-muted)", fontSize: "14px" }} className="hover-link">Molecular substitution</Link></li>
            <li><Link to="/explore" style={{ color: "var(--text-muted)", fontSize: "14px" }} className="hover-link">Food Explorer</Link></li>
            <li><Link to="/visualize" style={{ color: "var(--text-muted)", fontSize: "14px" }} className="hover-link">Flavor Map</Link></li>
          </ul>
        </div>

        {/* Community */}
        <div>
          <h4 style={{ marginBottom: "20px", fontSize: "16px" }}>Community</h4>
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "12px" }}>
            <li><a href="https://cosylab.iiitd.edu.in/flavordb/" target="_blank" rel="noopener" style={{ color: "var(--text-muted)", fontSize: "14px" }} className="hover-link">FlavorDB</a></li>
            <li><a href="https://cosylab.iiitd.edu.in/recipedb/" target="_blank" rel="noopener" style={{ color: "var(--text-muted)", fontSize: "14px" }} className="hover-link">RecipeDB</a></li>
            <li><a href="#" style={{ color: "var(--text-muted)", fontSize: "14px" }} className="hover-link">Molecular Kitchen</a></li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h4 style={{ marginBottom: "20px", fontSize: "16px" }}>Connect</h4>
          <div style={{ display: "flex", gap: "16px" }}>
            <a href="#" className="social-icon"><Github size={20} /></a>
            <a href="#" className="social-icon"><Twitter size={20} /></a>
            <a href="#" className="social-icon"><Linkedin size={20} /></a>
            <a href="#" className="social-icon"><Mail size={20} /></a>
          </div>
        </div>
      </div>

      <div className="container" style={{ 
        paddingTop: "32px", 
        borderTop: "1px solid var(--border)", 
        display: "flex", 
        justifyContent: "space-between", 
        alignItems: "center",
        flexWrap: "wrap",
        gap: "16px"
      }}>
        <p style={{ fontSize: "13px", color: "var(--text-muted)" }}>
          © {currentYear} ByteBite. Lab-grown in Culinary AI Research.
        </p>
        <div style={{ display: "flex", gap: "24px" }}>
          <a href="#" style={{ fontSize: "13px", color: "var(--text-muted)" }}>Privacy Policy</a>
          <a href="#" style={{ fontSize: "13px", color: "var(--text-muted)" }}>Terms of Service</a>
        </div>
      </div>

      <style>{`
        .hover-link:hover { color: var(--accent) !important; text-decoration: underline; }
        .social-icon { 
          color: var(--text-muted); 
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          border: 1px solid var(--border);
        }
        .social-icon:hover { 
          color: var(--accent); 
          border-color: var(--accent);
          background: rgba(251, 191, 36, 0.05);
          transform: translateY(-2px);
        }
      `}</style>
    </footer>
  );
}
