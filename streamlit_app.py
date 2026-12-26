"""Shows the portfolio full-screen in Streamlit.

The page itself is built from src/ with `npm run build:streamlit`.
"""

from pathlib import Path

import streamlit as st

ROOT = Path(__file__).parent

st.set_page_config(
    page_title="Sahil Patil | AI/ML developer",
    page_icon="🤖",
    layout="wide",
    initial_sidebar_state="collapsed",
)

# Hide Streamlit's own header and padding so the site fills the window
st.html(
    """
    <style>
      header[data-testid="stHeader"], footer { display: none; }
      .stApp, [data-testid="stMain"] { overflow: hidden; }
      [data-testid="stMainBlockContainer"] { padding: 0; max-width: none; }
      [data-testid="stVerticalBlock"] { gap: 0; }
      iframe {
        position: fixed; inset: 0; z-index: 1;
        width: 100vw; height: 100vh; height: 100dvh; border: 0;
      }
    </style>
    """
)

st.iframe(ROOT / "streamlit_site" / "index.html", height=900)
