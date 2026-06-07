import http.server
import socketserver
import webbrowser
import threading
import os
import sys

PORT = 8000

# Set the serving directory to the script's container directory
current_dir = os.path.dirname(os.path.abspath(__file__))
os.chdir(current_dir)

class QuietHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    """Subclass to clean up console prints so they are pleasant and clean."""
    def log_message(self, format, *args):
        # Silence logging of individual assets to keep console clean
        pass

def launch_browser():
    print(f"\n🚀 SQLQuest is ready! Opening http://localhost:{PORT} in your browser...")
    webbrowser.open_new(f"http://localhost:{PORT}")

if __name__ == "__main__":
    # Set up one-shot thread to open browser after socket starts
    threading.Timer(0.6, launch_browser).start()
    
    # Enable address reuse so restarts are instant and clean
    socketserver.TCPServer.allow_reuse_address = True
    
    try:
        with socketserver.TCPServer(("", PORT), QuietHTTPRequestHandler) as httpd:
            print("=" * 60)
            print("                🎓 SQLQuest Localhost Practice Server 🎓")
            print("=" * 60)
            print(f"📍 Directory : {current_dir}")
            print(f"🔗 Host URL  : http://localhost:{PORT}")
            print("\n💡 Press Ctrl+C at any time in this window to stop the server.")
            print("=" * 60)
            httpd.serve_forever()
    except KeyboardInterrupt:
        print("\n👋 SQLQuest server terminated. Thanks for practicing SQL!")
    except Exception as e:
        print(f"\n❌ Error starting server: {e}")
        print("Please check if another server is already running on port 8000.")
