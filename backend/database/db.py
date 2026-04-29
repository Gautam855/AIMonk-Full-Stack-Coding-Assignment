import os
from supabase import create_client, Client
from dotenv import load_dotenv

dotenv_path = os.path.join(os.path.dirname(os.path.dirname(__file__)), '.env')
load_dotenv(dotenv_path)

url: str = os.environ.get("SUPABASE_URL")
key: str = os.environ.get("SUPABASE_KEY")
supabase: Client = create_client(url, key)

class DB:
    @staticmethod
    def insert_tree(data):
        return supabase.table('schemas').insert(data).execute()
    
    @staticmethod
    def get_tree(id):
        return supabase.table('schemas').select("*").eq("id", id).execute()
    
    @staticmethod
    def get_trees():
        return supabase.table('schemas').select("*").execute()
    
    @staticmethod
    def update_tree(id, data):
        return supabase.table('schemas').update(data).eq("id", id).execute()
    
    @staticmethod
    def delete_tree(id):
        return supabase.table('schemas').delete().eq("id", id).execute()