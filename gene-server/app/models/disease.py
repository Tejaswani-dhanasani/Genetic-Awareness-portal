from typing import List, Literal
from pydantic import BaseModel, ConfigDict, EmailStr, Field, HttpUrl

class Base(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True, extra="forbid")

class Disease(Base):
    name: str = Field(min_length=2, max_length=120)
    type: Literal["Dominant", "Recessive", "X-linked"]
    gene: str = Field(min_length=1, max_length=60)
    short: str = Field(min_length=3, max_length=300)
    symptoms: List[str] = Field(min_length=1)
    care: str = Field(min_length=3, max_length=1000)
    img: Literal["", "brca", "sickle", "cf"] = ""

class Gene(Base):
    symbol: str = Field(min_length=1, max_length=20)
    name: str = Field(min_length=2, max_length=150)
    function: str = Field(min_length=3, max_length=1000)
    disorders: List[str] = []
    chromosome: str = Field(min_length=1, max_length=10)
    inheritance: str = Field(min_length=3, max_length=60)

class Resource(Base):
    title: str = Field(min_length=3, max_length=150)
    category: str = Field(min_length=2, max_length=60)
    summary: str = Field(default="", max_length=1000)
    url: HttpUrl

class Enquiry(Base):
    name: str = Field(min_length=2, max_length=80)
    email: EmailStr
    message: str = Field(min_length=5, max_length=200)
