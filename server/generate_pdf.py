from fpdf import FPDF
import os

class CodePDF(FPDF):
    def header(self):
        self.set_font("Courier", 'B', 12)
        self.cell(0, 10, "AqionVox MVP - Integrations Code Review", 0, 1, 'C')
        self.ln(5)

    def footer(self):
        self.set_y(-15)
        self.set_font("Courier", 'I', 8)
        self.cell(0, 10, f"Page {self.page_no()}", 0, 0, 'C')

    def chapter_title(self, title):
        self.set_font("Courier", 'B', 14)
        self.set_fill_color(200, 220, 255)
        self.cell(0, 10, title, 0, 1, 'L', True)
        self.ln(4)

    def chapter_body(self, body):
        self.set_font("Courier", '', 10)
        # Using multi_cell to handle line breaks
        self.multi_cell(0, 5, body)
        self.ln()

def generate_pdf():
    pdf = CodePDF()
    pdf.set_auto_page_break(auto=True, margin=15)

    files_to_include = [
        {"name": "Core42 Jais LLM", "path": "server/app/services/jais_llm.py"},
        {"name": "Azure Neural TTS", "path": "server/app/services/azure_tts.py"},
        {"name": "Whisper STT", "path": "server/app/services/whisper_stt.py"},
        {"name": "LiveKit/SIP Bridge", "path": "server/app/services/sip_bridge.py"},
        {"name": "Booking Service", "path": "server/app/api/booking.py"},
        {"name": "WhatsApp Webhooks", "path": "server/app/api/whatsapp.py"}
    ]

    base_dir = "/Users/user/AntigravityAqionVoxMVP"

    for item in files_to_include:
        file_path = os.path.join(base_dir, item['path'])
        try:
            with open(file_path, "r", encoding="utf-8") as f:
                code_content = f.read()
        except FileNotFoundError:
            code_content = "File not found."

        pdf.add_page()
        pdf.chapter_title(f"{item['name']} ({item['path']})")
        # Ensure unicode issues are handled for fpdf2
        try:
            pdf.chapter_body(code_content)
        except Exception as e:
            # Fallback to ascii if strange characters break fpdf2 defaults
            pdf.chapter_body(code_content.encode('latin-1', 'replace').decode('latin-1'))

    pdf.output("/Users/user/AntigravityAqionVoxMVP/AqionVox_Integrations_Review.pdf")
    print("PDF generated successfully.")

if __name__ == "__main__":
    generate_pdf()
