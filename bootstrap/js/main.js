// Main JavaScript for Glow Studio

$(document).ready(function() {
    
    // Smooth scrolling for anchor links
    $('a[href^="#"]').on('click', function(event) {
        var target = $(this.getAttribute('href'));
        if (target.length) {
            event.preventDefault();
            $('html, body').stop().animate({
                scrollTop: target.offset().top - 80
            }, 1000);
        }
    });
    
    // Form submission handler
    $('.appointment-form').on('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        var formData = {
            firstName: $(this).find('input[placeholder*="First Name"]').val(),
            lastName: $(this).find('input[placeholder*="Last Name"]').val(),
            email: $(this).find('input[type="email"]').val(),
            phone: $(this).find('input[type="tel"]').val(),
            date: $(this).find('input[type="date"]').val(),
            service: $(this).find('select').val(),
            message: $(this).find('textarea').val()
        };
        
        // Basic validation
        if (!formData.firstName || !formData.lastName || !formData.email || !formData.phone || !formData.date || !formData.service) {
            alert('Please fill in all required fields marked with *');
            return;
        }
        
        // Email validation
        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            alert('Please enter a valid email address');
            return;
        }
        
        // Phone validation (South African format)
        var phoneRegex = /^(\+27|0)[1-9][0-9]{8}$/;
        if (!phoneRegex.test(formData.phone.replace(/\s/g, ''))) {
            alert('Please enter a valid South African phone number (e.g., 065 520 1158 or +27655201158)');
            return;
        }
        
        // Date validation (cannot be in the past)
        var selectedDate = new Date(formData.date);
        var today = new Date();
        today.setHours(0, 0, 0, 0);
        
        if (selectedDate < today) {
            alert('Please select a future date for your appointment');
            return;
        }
        
        // In a real application, you would send this data to a server
        // For now, we'll show a success message
        alert('Thank you for booking with Glow Studio! We will contact you within 24 hours to confirm your appointment.');
        
        // Reset form
        $(this).trigger('reset');
    });
    
    // Newsletter subscription
    $('.newsletter-form').on('submit', function(e) {
        e.preventDefault();
        var email = $(this).find('input[type="email"]').val();
        
        if (email) {
            // Basic email validation
            var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Please enter a valid email address');
                return;
            }
            
            alert('Thank you for subscribing to our newsletter! You will receive beauty tips and exclusive offers.');
            $(this).trigger('reset');
        } else {
            alert('Please enter your email address');
        }
    });
    
    // Set minimum date for appointment to today
    var today = new Date().toISOString().split('T')[0];
    $('input[type="date"]').attr('min', today);
    
    // Fix for select dropdown display issues
    function fixSelectDropdown() {
        $('select.appointment-form-input').each(function() {
            var $this = $(this);
            var selectedText = $this.find('option:selected').text();
            
            // Ensure the select has proper height
            $this.css({
                'height': '55px',
                'line-height': '1.5',
                'padding-top': '15px',
                'padding-bottom': '15px'
            });
            
            // Update placeholder color
            if ($this.val() === '') {
                $this.css('color', '#999');
            } else {
                $this.css('color', '#555');
            }
        });
    }
    
    // Apply fixes on load
    fixSelectDropdown();
    
    // Apply fixes on change
    $('select.appointment-form-input').on('change', function() {
        fixSelectDropdown();
    });
    
    // Add animation on scroll
    $(window).on('scroll', function() {
        $('.service-item, .advantage-item, .class-item, .therapist-item').each(function() {
            var elementTop = $(this).offset().top;
            var elementBottom = elementTop + $(this).outerHeight();
            var viewportTop = $(window).scrollTop();
            var viewportBottom = viewportTop + $(window).height();
            
            if (elementBottom > viewportTop && elementTop < viewportBottom - 100) {
                $(this).addClass('animated');
            }
        });
    });
    
    // Initialize animations
    $(window).trigger('scroll');
    
    // Add WhatsApp click tracking
    $('a[href*="wa.me"], a[href*="whatsapp"]').on('click', function() {
        // You can add analytics tracking here
        console.log('WhatsApp link clicked: ' + $(this).attr('href'));
    });
    
    // Phone number formatting
    $('input[type="tel"]').on('input', function() {
        var phone = $(this).val().replace(/\D/g, '');
        
        // Format as South African number
        if (phone.length > 0) {
            if (phone.startsWith('0')) {
                phone = phone.replace(/^0/, '+27');
            } else if (!phone.startsWith('+27') && phone.length >= 9) {
                phone = '+27' + phone;
            }
        }
        
        // Format with spaces for display
        if (phone.length > 2) {
            phone = phone.replace(/(\+\d{2})(\d{2})(\d{3})(\d{4})/, '$1 $2 $3 $4');
        }
        
        $(this).val(phone);
    });
    
    // Service buttons animation
    $('.service-btn, .class-btn, .cta-btn').on('mouseenter', function() {
        $(this).css('transform', 'translateY(-3px)');
    }).on('mouseleave', function() {
        $(this).css('transform', 'translateY(0)');
    });
});