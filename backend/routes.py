from fastapi import APIRouter, HTTPException, status
from typing import List
from datetime import datetime
from models import (
    AppointmentCreate, 
    Appointment, 
    AppointmentResponse,
    ContactMessage,
    ContactMessageCreate
)
from database import db
import logging

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api", tags=["appointments"])


@router.post("/appointments", response_model=AppointmentResponse, status_code=status.HTTP_201_CREATED)
async def create_appointment(appointment_data: AppointmentCreate):
    """Create a new appointment request"""
    try:
        appointment = Appointment(**appointment_data.model_dump())
        appointment_dict = appointment.model_dump()
        
        # Convert datetime to string for MongoDB
        appointment_dict['created_at'] = appointment_dict['created_at'].isoformat()
        appointment_dict['updated_at'] = appointment_dict['updated_at'].isoformat()
        
        await db.appointments.insert_one(appointment_dict)
        
        logger.info(f"New appointment created: {appointment.id} for {appointment.name}")
        
        return AppointmentResponse(
            id=appointment.id,
            name=appointment.name,
            phone=appointment.phone,
            email=appointment.email,
            service=appointment.service,
            date=appointment.date,
            time=appointment.time,
            message=appointment.message,
            is_emergency=appointment.is_emergency,
            status=appointment.status,
            created_at=appointment.created_at
        )
    except Exception as e:
        logger.error(f"Error creating appointment: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to create appointment. Please try again."
        )


@router.get("/appointments", response_model=List[AppointmentResponse])
async def get_appointments():
    """Get all appointments (admin endpoint)"""
    try:
        appointments = await db.appointments.find().sort("created_at", -1).to_list(1000)
        result = []
        for apt in appointments:
            # Parse datetime strings back to datetime objects
            created_at = apt.get('created_at')
            if isinstance(created_at, str):
                created_at = datetime.fromisoformat(created_at)
            
            result.append(AppointmentResponse(
                id=apt['id'],
                name=apt['name'],
                phone=apt['phone'],
                email=apt.get('email'),
                service=apt['service'],
                date=apt['date'],
                time=apt.get('time'),
                message=apt.get('message'),
                is_emergency=apt.get('is_emergency', False),
                status=apt.get('status', 'pending'),
                created_at=created_at
            ))
        return result
    except Exception as e:
        logger.error(f"Error fetching appointments: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to fetch appointments"
        )


@router.get("/appointments/{appointment_id}", response_model=AppointmentResponse)
async def get_appointment(appointment_id: str):
    """Get a specific appointment by ID"""
    appointment = await db.appointments.find_one({"id": appointment_id})
    if not appointment:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Appointment not found"
        )
    
    created_at = appointment.get('created_at')
    if isinstance(created_at, str):
        created_at = datetime.fromisoformat(created_at)
    
    return AppointmentResponse(
        id=appointment['id'],
        name=appointment['name'],
        phone=appointment['phone'],
        email=appointment.get('email'),
        service=appointment['service'],
        date=appointment['date'],
        time=appointment.get('time'),
        message=appointment.get('message'),
        is_emergency=appointment.get('is_emergency', False),
        status=appointment.get('status', 'pending'),
        created_at=created_at
    )


@router.patch("/appointments/{appointment_id}/status")
async def update_appointment_status(appointment_id: str, status: str):
    """Update appointment status"""
    valid_statuses = ["pending", "confirmed", "completed", "cancelled"]
    if status not in valid_statuses:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Invalid status. Must be one of: {valid_statuses}"
        )
    
    result = await db.appointments.update_one(
        {"id": appointment_id},
        {"$set": {"status": status, "updated_at": datetime.utcnow().isoformat()}}
    )
    
    if result.modified_count == 0:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Appointment not found"
        )
    
    return {"message": "Status updated successfully", "status": status}


@router.post("/contact", status_code=status.HTTP_201_CREATED)
async def submit_contact(contact_data: ContactMessageCreate):
    """Submit a contact message"""
    try:
        contact = ContactMessage(**contact_data.model_dump())
        contact_dict = contact.model_dump()
        contact_dict['created_at'] = contact_dict['created_at'].isoformat()
        
        await db.contact_messages.insert_one(contact_dict)
        
        logger.info(f"New contact message from: {contact.name}")
        
        return {"message": "Message sent successfully", "id": contact.id}
    except Exception as e:
        logger.error(f"Error submitting contact: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to send message. Please try again."
        )


@router.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "service": "Aggarwal Dental Clinic API"}
