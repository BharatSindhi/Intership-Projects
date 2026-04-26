import streamlit as st
st.title("dynamic chatbot")

def login_screen():
    st.header("This app is private.")
    st.subheader("Please log in.")
    st.button("Log in with Google", on_click=st.login)

if not st.user.is_logged_in:
    login_screen()
    
else:
    st.header(f"Welcome, {st.user.name}!")
    st.button("Log out", on_click=st.logout)
    api_key=st.sidebar.text_input("enter API key", type="password")
    prompt=st.chat_input("Enter your prompt here")
    

